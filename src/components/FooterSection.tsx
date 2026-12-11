import { useState } from 'react';

export function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full h-[898px] bg-[#082c4e] overflow-hidden"
      data-node-id="1:763"
    >
      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        <div className="absolute h-[654px] left-[11.11%] right-[11.11%] top-[140px]" data-node-id="1:765">
          {/* Top CTA */}
          <div className="relative h-[232px] w-full" data-node-id="1:766">
            <div className="absolute h-[495px] left-[84.2%] right-[-13.66%] top-[-140px] pointer-events-none" data-node-id="1:770">
              <div className="absolute left-1/2 -translate-x-1/2 size-[330px] top-[174px]" data-node-id="1:771">
                <img alt="" className="block size-full max-w-none" src="/assets/e5d2f8975f33b6b7.svg" />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 h-[165px] w-[330px] top-[-69px]" data-node-id="1:773">
                <img alt="" className="block size-full max-w-none" src="/assets/6a40e17d2d0b140d.svg" />
              </div>
            </div>

            <h2
              className="max-w-[564px] font-['DM_Sans',sans-serif] font-normal text-[51px] leading-[67.2px] tracking-[1.12px] text-white"
              data-node-id="1:775"
            >
              We want to hear about what you&apos;re building
            </h2>

            <a
              href="mailto:info@indicius.com"
              className="mt-[32px] inline-flex items-center justify-center w-[148px] h-[57px] rounded-[100px] bg-[#fc0] font-['DM_Sans',sans-serif] text-[18px] leading-[25.2px] text-[#082c4e] hover:bg-[#ffd633] transition-colors"
              data-node-id="1:767"
            >
              Let&apos;s chat
            </a>
          </div>

          {/* Bottom Grid */}
          <div className="absolute h-[247px] left-0 right-0 top-[407px]" data-node-id="1:776">
            {/* Address & Copyright */}
            <div className="font-['DM_Sans',sans-serif] text-[17px] leading-[33.6px] text-white" data-node-id="1:804">
              <p>Av. del Libertador 1000, B1638</p>
              <p>Vicente López,</p>
              <p className="text-[18px]">Buenos Aires, Argentina</p>
              <a href="mailto:info@indicius.com" className="block hover:text-[#fc0] transition-colors">
                info@indicius.com
              </a>
              <p className="mt-[80px] text-[17px]">© Indicius 2020</p>
            </div>

            {/* Links & Newsletter */}
            <div className="absolute bottom-0 h-[241px] left-[44.24%] right-[24.33%]" data-node-id="1:777">
              <div className="grid grid-cols-2 gap-x-[40px] font-['DM_Sans',sans-serif] text-[17px] leading-[33.6px] text-white" data-node-id="1:784">
                <div className="flex flex-col">
                  <a href="#" className="hover:text-[#fc0] transition-colors">Home</a>
                  <a href="#work" className="text-[18px] hover:text-[#fc0] transition-colors">Work</a>
                  <a href="#services" className="hover:text-[#fc0] transition-colors">Services</a>
                </div>
                <div className="flex flex-col">
                  <a href="#about" className="hover:text-[#fc0] transition-colors">About</a>
                  <a href="#contact" className="text-[18px] hover:text-[#fc0] transition-colors">Contact</a>
                  <a href="#about" className="text-[18px] hover:text-[#fc0] transition-colors">Culture</a>
                </div>
              </div>

              <div className="mt-[66px]" data-node-id="1:778">
                <p className="font-['DM_Sans',sans-serif] text-[12px] leading-[33.6px] uppercase text-white">
                  Indi updates. No spam.
                </p>
                {subscribed ? (
                  <p className="font-['DM_Sans',sans-serif] text-[17px] leading-[37px] text-[#fc0]">
                    Thanks for subscribing!
                  </p>
                ) : (
                  <form onSubmit={handleSubmit} className="relative flex items-center border-b border-[#d9d9da] pb-[4px]">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Subscribe to our newsletter"
                      className="w-full bg-transparent font-['DM_Sans',sans-serif] font-medium text-[17px] leading-[33.6px] text-white placeholder-[#ffffffb3] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="ml-2 shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      <img alt="" className="w-[18px] h-[10px]" src="/assets/de1973db6518509d.svg" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Social Icons */}
            <div className="absolute right-0 top-[103px] flex flex-col gap-[16px]" data-node-id="1:793">
              <a href="https://dribbble.com" target="_blank" rel="noreferrer" aria-label="Dribbble" className="size-[24px] hover:opacity-80 transition-opacity">
                <img alt="" className="block size-full" src="/assets/cee5992e09a2ddc0.svg" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="size-[24px] hover:opacity-80 transition-opacity">
                <img alt="" className="block size-full" src="/assets/d046f9565e230991.svg" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="size-[24px] hover:opacity-80 transition-opacity">
                <img alt="" className="block size-full" src="/assets/65df636aaf6ba47f.svg" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="size-[24px] hover:opacity-80 transition-opacity">
                <img alt="" className="block size-full" src="/assets/2a35b1f3731e78ca.svg" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
