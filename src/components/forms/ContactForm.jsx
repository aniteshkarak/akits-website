import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Info,
} from 'lucide-react';
import { industries } from '../../data/industries';
import { getAllServiceOptions } from '../../data/services';
import { company } from '../../data/company';
import { submitEnquiry } from '../../services/api';

const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.')
    .max(20, 'Phone number appears too long.')
    .regex(/^[+\d\s()-]+$/, 'Phone number can contain only digits, spaces, +, -, and ().'),
  businessName: z
    .string()
    .trim()
    .min(2, 'Please enter your business or organization name.')
    .max(120, 'Business name must be 120 characters or fewer.'),
  industry: z
    .string()
    .min(1, 'Please select your industry.'),
  interestedService: z
    .string()
    .min(1, 'Please select the service you are interested in.'),
  estimatedBudget: z.string().optional(),
  projectDescription: z
    .string()
    .trim()
    .min(15, 'Please share a brief description of your project (at least 15 characters).')
    .max(2000, 'Project description must be 2000 characters or fewer.'),
});

const budgetRanges = [
  'Prefer to discuss during consultation',
  'Under ₹15,000',
  '₹15,000 – ₹35,000',
  '₹35,000 – ₹75,000',
  '₹75,000+',
  'Monthly Retainer (Marketing / Maintenance)',
];

export default function ContactForm({ defaultService = '' }) {
  const [submissionState, setSubmissionState] = useState(null);
  const [submitError, setSubmitError] = useState('');

  const serviceOptions = getAllServiceOptions();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      businessName: '',
      industry: '',
      interestedService: defaultService || '',
      estimatedBudget: '',
      projectDescription: '',
    },
  });

  const onSubmit = async (data) => {
    setSubmitError('');
    try {
      const result = await submitEnquiry(data);
      setSubmissionState(result);
      reset();
    } catch (err) {
      setSubmitError(
        err?.response?.data?.message ||
          'Unable to process your submission right now. Please try WhatsApp or email directly.'
      );
    }
  };

  if (submissionState) {
    const whatsappSummary = encodeURIComponent(
      `Hello AKITS, I just prepared a project enquiry.\nName: ${submissionState.payload?.fullName}\nBusiness: ${submissionState.payload?.businessName}\nService: ${submissionState.payload?.interestedService}\nDetails: ${submissionState.payload?.projectDescription}`
    );

    return (
      <div className="bg-white border border-[#EAECF0] rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-4">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>

        <h3 className="text-xl font-bold text-[#101828]">
          {submissionState.mode === 'demo'
            ? 'Enquiry Preview Validated (Frontend Demo Mode)'
            : 'Thank You — Your Enquiry Has Been Received'}
        </h3>

        {submissionState.mode === 'demo' ? (
          <div className="mt-3 space-y-3 text-sm text-[#344054] leading-relaxed">
            <p>
              All fields passed validation cleanly. Because this frontend phase runs without a live
              backend database connected yet, this submission was <strong>not transmitted or stored</strong> on a server.
            </p>
            <div className="bg-[#F8FAFC] border border-[#EAECF0] rounded-xl p-4 text-xs text-[#667085] space-y-1">
              <p>
                <strong className="text-[#101828]">Future Backend Ready:</strong> Prepared for{' '}
                <code>POST /api/enquiries</code> via <code>VITE_API_BASE_URL</code>.
              </p>
            </div>
            <p>
              To send these details to AKITS immediately, click below to open WhatsApp with your
              enquiry summary pre-filled:
            </p>
          </div>
        ) : (
          <p className="mt-3 text-sm text-[#667085] leading-relaxed">
            Our team will review your project details and follow up with you shortly.
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/${company.contact.whatsappNumber}?text=${whatsappSummary}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Send Summary via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmissionState(null)}
            className="inline-flex items-center justify-center bg-white hover:bg-[#F8FAFC] text-[#101828] border border-[#D0D5DD] text-sm font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            Prepare Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white border border-[#EAECF0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5"
    >
      <div className="flex items-start gap-2.5 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-3.5 text-xs text-[#1E3A8A]">
        <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Frontend Demo Mode:</strong> Form validation and submission states are active. No
          backend server is connected in this phase—submitted details are not stored remotely unless{' '}
          <code>VITE_ENABLE_BACKEND=true</code> is configured.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl p-3.5 text-sm text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-[#101828] mb-1.5"
          >
            Full Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            {...register('fullName')}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] ${
              errors.fullName ? 'border-red-500' : 'border-[#D0D5DD]'
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#101828] mb-1.5"
          >
            Email Address <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] ${
              errors.email ? 'border-red-500' : 'border-[#D0D5DD]'
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-[#101828] mb-1.5"
          >
            Phone / WhatsApp Number <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            {...register('phone')}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] ${
              errors.phone ? 'border-red-500' : 'border-[#D0D5DD]'
            }`}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-red-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Business Name */}
        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-medium text-[#101828] mb-1.5"
          >
            Business / Organization Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="businessName"
            type="text"
            autoComplete="organization"
            placeholder="Your company, clinic, or brand"
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={errors.businessName ? 'businessName-error' : undefined}
            {...register('businessName')}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] ${
              errors.businessName ? 'border-red-500' : 'border-[#D0D5DD]'
            }`}
          />
          {errors.businessName && (
            <p id="businessName-error" className="mt-1.5 text-xs text-red-600">
              {errors.businessName.message}
            </p>
          )}
        </div>

        {/* Industry */}
        <div>
          <label
            htmlFor="industry"
            className="block text-sm font-medium text-[#101828] mb-1.5"
          >
            Industry <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="industry"
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? 'industry-error' : undefined}
            {...register('industry')}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] ${
              errors.industry ? 'border-red-500' : 'border-[#D0D5DD]'
            }`}
          >
            <option value="">Select industry...</option>
            {industries.map((ind) => (
              <option key={ind.id} value={ind.name}>
                {ind.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
          {errors.industry && (
            <p id="industry-error" className="mt-1.5 text-xs text-red-600">
              {errors.industry.message}
            </p>
          )}
        </div>

        {/* Interested Service */}
        <div>
          <label
            htmlFor="interestedService"
            className="block text-sm font-medium text-[#101828] mb-1.5"
          >
            Interested Service <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="interestedService"
            aria-invalid={Boolean(errors.interestedService)}
            aria-describedby={errors.interestedService ? 'interestedService-error' : undefined}
            {...register('interestedService')}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] ${
              errors.interestedService ? 'border-red-500' : 'border-[#D0D5DD]'
            }`}
          >
            <option value="">Select a service...</option>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.interestedService && (
            <p id="interestedService-error" className="mt-1.5 text-xs text-red-600">
              {errors.interestedService.message}
            </p>
          )}
        </div>
      </div>

      {/* Estimated Budget (Optional) */}
      <div>
        <label
          htmlFor="estimatedBudget"
          className="block text-sm font-medium text-[#101828] mb-1.5"
        >
          Estimated Budget <span className="text-xs text-[#667085] font-normal">(Optional)</span>
        </label>
        <select
          id="estimatedBudget"
          {...register('estimatedBudget')}
          className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
        >
          <option value="">Select an estimated range (optional)...</option>
          {budgetRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="projectDescription"
          className="block text-sm font-medium text-[#101828] mb-1.5"
        >
          Project Description <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <textarea
          id="projectDescription"
          rows={4}
          placeholder="Tell us about your business goals, website or software needs, or digital marketing objectives..."
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={errors.projectDescription ? 'projectDescription-error' : undefined}
          {...register('projectDescription')}
          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] ${
            errors.projectDescription ? 'border-red-500' : 'border-[#D0D5DD]'
          }`}
        />
        {errors.projectDescription && (
          <p id="projectDescription-error" className="mt-1.5 text-xs text-red-600">
            {errors.projectDescription.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#667085]">
          Fields marked with <span className="text-red-600">*</span> are required.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors shadow-xs cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Validating Enquiry...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              Submit Project Enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
