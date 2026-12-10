import { ArrowLeft, Compass } from 'lucide-react';
import SEO from '../components/common/SEO';
import Button from '../components/common/Button';

export default function NotFoundPage() {
  return (
    <section className="py-24 px-4 bg-subtle-grid min-h-[70vh] flex items-center justify-center">
      <SEO
        title="404 — Page Not Found"
        description="The page you are looking for could not be found on AKITS."
        path="/404"
      />
      <div className="max-w-lg w-full bg-white border border-[#EAECF0] rounded-2xl p-8 sm:p-10 text-center shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto mb-4">
          <Compass className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          Error 404
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#101828]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
          The route you requested does not exist or may have moved. Explore our homepage or browse
          our services directory instead.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button to="/" variant="primary">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Button>
          <Button to="/services" variant="secondary">
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}
