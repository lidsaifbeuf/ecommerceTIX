import Image from "next/image";

type Props = { variant?: "sign-in" | "sign-up" };

const providers = [
  { name: "Google", icon: "/google.svg" },
  { name: "Apple", icon: "/apple.svg" },
] as const;

export default function SocialProviders({ variant = "sign-in" }: Props) {
  return (
    <div className="space-y-3">
      {providers.map(({ name, icon }) => (
        <button
          key={name}
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-light-300 bg-light-100 px-4 py-3 text-body-medium text-dark-900 transition-colors hover:bg-light-200 focus:outline-none focus:ring-2 focus:ring-dark-900/10"
          aria-label={`${variant === "sign-in" ? "Continue" : "Sign up"} with ${name}`}
        >
          <Image src={icon} alt="" width={18} height={18} />
          <span>Continue with {name}</span>
        </button>
      ))}
    </div>
  );
}
