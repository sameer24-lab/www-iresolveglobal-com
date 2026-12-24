import mark from "@/assets/logo-mark.png";

const Logo = () => (
  <span className="flex items-center gap-2.5 whitespace-nowrap">
    <img src={mark} alt="" width={32} height={36} className="h-9 w-auto" />
    <span className="font-heading text-lg font-bold tracking-tight">
      iResolve <span className="text-primary">Global</span>
    </span>
  </span>
);

export default Logo;
