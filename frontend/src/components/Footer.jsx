function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#234d35] text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-sm">
        <span className="text-lg font-semibold">BankUI</span>
        <span>&copy; {year} BankUI. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;
