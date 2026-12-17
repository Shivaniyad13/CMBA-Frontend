"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { registerForWebinarAction } from "@/app/actions/webinars";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

interface WebinarRegisterButtonProps {
  webinarId: string;
  webinarTitle: string;
  webinarDate?: string;
  webinarTime?: string;
  location?: string;
  currentUser?: {
    id: string;
    name?: string | null;
    email?: string | null;
    role?: string;
  } | null;
  buttonText?: string;
  className?: string;
  variant?: "default" | "outline" | "ghost" | "link" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
}

export default function WebinarRegisterButton({
  webinarId,
  webinarTitle,
  webinarDate,
  webinarTime,
  location,
  currentUser,
  buttonText = "Register Seat",
  className,
  variant = "default",
  size = "sm",
}: WebinarRegisterButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: "",
    age: "",
    gender: "",
    city: "",
    state: "",
    occupation: "",
    emergencyContact: "",
    reason: "",
  });

  const openRegistration = () => {
    if (!currentUser?.id) {
      router.push(`/login?callbackUrl=${encodeURIComponent(`/webinars/${webinarId}`)}`);
      return;
    }

    setError(null);
    setSuccess(null);
    setIsOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = await registerForWebinarAction(webinarId, {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        age: form.age ? Number(form.age) : 0,
        gender: form.gender,
        city: form.city.trim(),
        state: form.state.trim(),
        occupation: form.occupation.trim(),
        emergencyContact: form.emergencyContact.trim(),
        reason: form.reason.trim(),
      });

      setSuccess(result.message);
      router.refresh();
    } catch (submitError: unknown) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not register for this webinar. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={openRegistration}
      >
        {buttonText}
      </Button>

      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          if (!isSubmitting) setIsOpen(open);
        }}
      >
        <DialogContent className="w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Register for {webinarTitle}</DialogTitle>
            <DialogDescription>
              Submit your details to reserve a seat. Registration is linked to your signed-in account.
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-lg border border-pink-100 bg-pink-50/60 p-3 text-sm text-slate-700">
            {webinarDate && <p><strong>Date:</strong> {webinarDate}</p>}
            {webinarTime && <p><strong>Time:</strong> {webinarTime}</p>}
            {location && <p><strong>Location:</strong> {location}</p>}
          </div>

          {success ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              {success}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor={`registration-name-${webinarId}`}>Full name *</Label>
                  <Input
                    id={`registration-name-${webinarId}`}
                    value={form.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="name"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`registration-email-${webinarId}`}>Email address *</Label>
                  <Input
                    id={`registration-email-${webinarId}`}
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    required
                    maxLength={254}
                    autoComplete="email"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`registration-phone-${webinarId}`}>Phone number *</Label>
                  <Input
                    id={`registration-phone-${webinarId}`}
                    type="tel"
                    value={form.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                    required
                    minLength={5}
                    maxLength={30}
                    autoComplete="tel"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`registration-age-${webinarId}`}>Age</Label>
                  <Input
                    id={`registration-age-${webinarId}`}
                    type="number"
                    min={1}
                    max={120}
                    step={1}
                    value={form.age}
                    onChange={(event) => updateField("age", event.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`registration-gender-${webinarId}`}>Gender</Label>
                  <select
                    id={`registration-gender-${webinarId}`}
                    value={form.gender}
                    onChange={(event) => updateField("gender", event.target.value)}
                    className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm"
                  >
                    <option value="">Select</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`registration-city-${webinarId}`}>City</Label>
                  <Input
                    id={`registration-city-${webinarId}`}
                    value={form.city}
                    onChange={(event) => updateField("city", event.target.value)}
                    maxLength={120}
                    autoComplete="address-level2"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`registration-state-${webinarId}`}>State</Label>
                  <Input
                    id={`registration-state-${webinarId}`}
                    value={form.state}
                    onChange={(event) => updateField("state", event.target.value)}
                    maxLength={120}
                    autoComplete="address-level1"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`registration-occupation-${webinarId}`}>Occupation</Label>
                  <Input
                    id={`registration-occupation-${webinarId}`}
                    value={form.occupation}
                    onChange={(event) => updateField("occupation", event.target.value)}
                    maxLength={120}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`registration-emergency-${webinarId}`}>Emergency contact</Label>
                  <Input
                    id={`registration-emergency-${webinarId}`}
                    type="tel"
                    value={form.emergencyContact}
                    onChange={(event) => updateField("emergencyContact", event.target.value)}
                    maxLength={30}
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <Label htmlFor={`registration-reason-${webinarId}`}>Reason for attending</Label>
                  <textarea
                    id={`registration-reason-${webinarId}`}
                    value={form.reason}
                    onChange={(event) => updateField("reason", event.target.value)}
                    maxLength={1000}
                    rows={3}
                    className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Registration"
                  )}
                </Button>
              </DialogFooter>
            </form>
          )}

          {success && (
            <DialogFooter>
              <Button type="button" onClick={() => setIsOpen(false)}>
                Done
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
