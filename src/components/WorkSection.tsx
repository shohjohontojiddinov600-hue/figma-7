export function WorkSection() {
  return (
    <section
      id="work"
      className="relative mx-auto w-full max-w-[1120px] h-[1041px]"
      data-node-id="1:156"
    >
      {/* Case Study 1: Columbia University */}
      <div className="absolute h-[420px] left-0 right-0 top-0" data-node-id="1:157">
        <div className="absolute h-[420px] left-0 top-0 w-[560px] overflow-hidden" data-node-id="1:810">
          <img
            alt="Columbia University genomics app"
            className="block size-full object-cover transition-transform duration-500 hover:scale-105"
            src="/assets/d9807e28895ef3aa.png"
          />
        </div>
        <div className="absolute h-[420px] left-1/2 right-0 top-0 bg-[#f2eae2]" data-node-id="1:159">
          <div className="absolute left-[7.14%] right-[7.14%] top-[40px]" data-node-id="1:165">
            <p className="font-['DM_Sans',sans-serif] text-[16px] leading-[19.2px] tracking-[0.16px] uppercase text-[#3098f3]">
              Columbia University
            </p>
            <h3 className="mt-[10px] font-['DM_Sans',sans-serif] text-[32px] leading-[38.4px] text-[#05051e]">
              Redesigning Columbia University&apos;s genomics app for on-the-go analysis
            </h3>
          </div>
          <a
            href="#case-study-columbia"
            className="group absolute left-[7.14%] bottom-[40px] inline-flex items-center gap-[12px] font-['DM_Sans',sans-serif] text-[18px] leading-[23.4px] text-[#05051e] hover:text-[#3098f3] transition-colors"
          >
            <span className="inline-block w-[24px] h-[25px]">
              <img alt="" className="block size-full" src="/assets/a6f75ddea5ad5219.svg" />
            </span>
            <span>View Case Study</span>
          </a>
        </div>
      </div>

      {/* Case Study 2: Nubi */}
      <div className="absolute h-[420px] left-0 right-0 top-[500px]" data-node-id="1:169">
        <div className="absolute h-[420px] left-0 right-1/2 top-0 bg-[#f2eae2]" data-node-id="1:171">
          <div className="absolute left-[7.14%] right-[7.14%] top-[40px]" data-node-id="1:177">
            <p className="font-['DM_Sans',sans-serif] text-[16px] leading-[19.2px] tracking-[0.16px] uppercase text-[#3098f3]">
              Nubi
            </p>
            <h3 className="mt-[10px] font-['DM_Sans',sans-serif] text-[32px] leading-[38.4px] text-[#05051e]">
              Designing a new product experience for a PayPal partner in the fintech industry
            </h3>
          </div>
          <a
            href="#case-study-nubi"
            className="group absolute left-[7.14%] bottom-[40px] inline-flex items-center gap-[12px] font-['DM_Sans',sans-serif] text-[18px] leading-[23.4px] text-[#05051e] hover:text-[#3098f3] transition-colors"
          >
            <span className="inline-block w-[24px] h-[25px]">
              <img alt="" className="block size-full" src="/assets/d4ffa16cbb3bda14.svg" />
            </span>
            <span>View Case Study</span>
          </a>
        </div>
        <div className="absolute h-[420px] left-[560px] top-0 w-[560px] overflow-hidden" data-node-id="1:811">
          <img
            alt="Nubi fintech product experience"
            className="block size-full object-cover transition-transform duration-500 hover:scale-105"
            src="/assets/7da6cd3f6eb8fb1f.png"
          />
        </div>
      </div>

      {/* View All Case Studies CTA */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[976px]" data-node-id="1:181">
        <a
          href="#work"
          className="inline-flex items-center justify-center w-[250px] h-[57px] rounded-[100px] bg-[#3098f3] font-['DM_Sans',sans-serif] font-bold text-[18px] leading-[25.2px] text-white hover:bg-[#1e80d8] transition-colors"
        >
          View All Case Studies
        </a>
      </div>
    </section>
  );
}
