import { BoothPageShell } from './BoothPageShell';
import erLogo from '../../../retreat-photobooth/er-logo.png';
import cat1 from './images/cat1.png';

interface LandingPageProps {
  onSnapNow: () => void;
}

export function LandingPage({ onSnapNow }: LandingPageProps) {
  return (
    <BoothPageShell className="flex flex-col items-center justify-center px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] sm:py-10">
      <div className="flex w-full max-w-3xl flex-col items-center text-center">
        <img
          src={erLogo}
          alt="Empowerment Retreat Photobooth"
          className="w-full max-w-[min(100%,40rem)] select-none object-contain px-2"
          draggable={false}
        />
        <div className="mt-5 flex flex-col items-center gap-3 sm:mt-2">
          <button
            type="button"
            onClick={onSnapNow}
            className="inline-flex max-w-full items-center gap-2 rounded-full border-2 border-primary-foreground bg-primary px-5 py-2.5 text-lg text-primary-foreground shadow-[0_6px_20px_rgba(91,64,46,0.18)] transition hover:border-primary hover:bg-muted/80 hover:text-primary hover:shadow-[0_8px_24px_rgba(91,64,46,0.22)] active:scale-[0.98] sm:px-6 sm:py-2 sm:text-[1.35rem]"
          >
            Snap now!
          </button>
        </div>
        <p className="mt-4 text-base text-secondary sm:text-lg">@airiririeu</p>
      </div>
    </BoothPageShell>
  );
}
