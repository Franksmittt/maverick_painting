"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { nap } from "@/lib/nap";

const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  service: z.string().min(1, "Please select a service type."),
  problems: z.string().min(10, "Please describe your needs in more detail (min 10 characters)."),
});
type ContactFormValues = z.infer<typeof ContactSchema>;

const serviceOptions = [
  "Interior painting",
  "Exterior painting",
  "Roof painting",
  "Body corporate painting",
  "Industrial / warehouse painting",
  "Epoxy flooring",
  "Stucco / wall coatings",
];

export function HeroContactForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    const message = [
      `Hi Maverick, I'd like a painting quote.`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      `Details: ${data.problems}`,
    ].join("\n");
    const whatsappUrl = `${nap.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    reset();
    setIsSubmitting(false);
  };

  return (
    <Card className="mx-auto w-full max-w-sm rounded-xl border-none bg-white shadow-2xl">
      <CardHeader className="pb-2 pt-6">
        <CardTitle className="mb-2 text-2xl font-extrabold text-primary">
          Get a free quote
        </CardTitle>
        <p className="text-sm leading-relaxed text-gray-600">
          Tell us what you need painted — we&apos;ll reply on WhatsApp with next steps.
        </p>
      </CardHeader>

      <CardContent className="pb-6 pt-2">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="group relative">
            <label htmlFor="name" className="sr-only">
              Your Name
            </label>
            <input
              id="name"
              {...register("name")}
              placeholder="Your Name"
              className={`w-full rounded-lg border bg-white px-3 py-2.5 text-base text-primary transition duration-300 focus:outline-none focus:ring-2 focus:ring-secondary ${
                errors.name
                  ? "border-red-600"
                  : "border-gray-400 placeholder:text-gray-600"
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div className="group relative">
            <label htmlFor="email" className="sr-only">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              {...register("email")}
              placeholder="Your Email"
              className={`w-full rounded-lg border bg-white px-3 py-2.5 text-base text-primary transition duration-300 focus:outline-none focus:ring-2 focus:ring-secondary ${
                errors.email
                  ? "border-red-600"
                  : "border-gray-400 placeholder:text-gray-600"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div className="group relative custom-select-wrapper">
            <label htmlFor="service" className="sr-only">
              Select Service Type
            </label>
            <select
              id="service"
              {...register("service")}
              className={`custom-select-arrow block w-full cursor-pointer rounded-lg border bg-white px-3 py-2.5 text-base text-primary focus:outline-none focus:ring-2 focus:ring-secondary ${
                errors.service
                  ? "border-red-600"
                  : "border-gray-400 placeholder:text-gray-600"
              }`}
              defaultValue=""
            >
              <option value="" disabled>
                Select painting service
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-600">
              <svg
                className="h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            {errors.service && (
              <p className="mt-1 text-xs text-red-600">{errors.service.message}</p>
            )}
          </div>

          <div className="group relative">
            <label htmlFor="problems" className="sr-only">
              Describe your needs
            </label>
            <textarea
              id="problems"
              {...register("problems")}
              rows={2}
              placeholder="Suburb, property type, and what needs painting"
              className={`w-full resize-none rounded-lg border bg-white px-3 py-2.5 text-base text-primary transition duration-300 focus:outline-none focus:ring-2 focus:ring-secondary ${
                errors.problems
                  ? "border-red-600"
                  : "border-gray-400 placeholder:text-gray-600"
              }`}
            />
            {errors.problems && (
              <p className="mt-1 text-xs text-red-600">{errors.problems.message}</p>
            )}
          </div>

          <div className="pt-1">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-whatsapp-green px-6 py-2.5 text-base font-bold text-primary shadow-xl transition duration-300 hover:bg-[#25C356] focus:outline-none focus:ring-4 focus:ring-whatsapp-green/40"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Opening WhatsApp...
                </>
              ) : (
                "Send on WhatsApp"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
