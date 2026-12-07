export function SiteFooter() {
  return (
    <footer className="bg-rg-graphite text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/RentalGuardian_Logo__Horizontal_White_BI-YrZrnDozzIs6EWlGh5FC05rHdFv4xH.png"
            alt="RentalGuardian"
            className="h-10 w-auto self-start opacity-90"
          />
          <div className="flex flex-col gap-1 text-sm leading-relaxed text-primary-foreground/70 md:text-right">
            <p>4605 Duke Drive #300, Mason, Ohio 45040</p>
            <p>Support: (888) 885-5550</p>
            <p>support@rentalguardian.com</p>
          </div>
        </div>
        <p className="border-t border-primary-foreground/10 pt-8 text-xs leading-relaxed text-primary-foreground/50 text-pretty">
          RentalGuardian.com is an online service/support distribution platform, and is not a
          licensed insurance agency, nor does it represent or sell insurance. This presentation
          is not intended to be an offer to solicit or sell RentalGuardian.com Recommended
          Platform Provider insurance programs in any jurisdiction where a RentalGuardian.com
          Recommended Platform Provider or their Underwriter(s) are not authorized or where such
          action would be unlawful. Only licensed insurance agents are qualified to evaluate the
          adequacy of your coverage or provide detailed explanation of coverage provisions,
          terms, and conditions. Products are offered by InsureStays (dba of Sandhills Insurance
          Group), via the RentalGuardian.com software distribution platform. PN 16269113,
          California License No.: 0M14453, Texas License No.: 2194106 &amp; 2205876.
        </p>
        <p className="text-sm text-primary-foreground/60">
          &copy; {new Date().getFullYear()} RentalGuardian. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
