export function BlogSection() {
  const articles = [
    {
      id: '1:687',
      icon: '/assets/ecdfbdc93535a6c7.svg',
      iconClass: 'w-[57px] h-[99px]',
      title: 'Yet another story about teams and work culture during pandemic time',
      href: 'https://medium.com',
    },
    {
      id: '1:699',
      icon: '/assets/7d3165b7f02d68d4.svg',
      iconClass: 'w-[120px] h-[100px]',
      title: 'How we Used a Remote Design Sprint to Kick off Product Development for a Healthtech Startup',
      href: 'https://medium.com',
    },
    {
      id: '1:715',
      icon: '/assets/caf024af8c29cac1.svg',
      iconClass: 'w-[120px] h-[100px]',
      title: 'Designers, we need to talk about business and strategy',
      href: 'https://medium.com',
    },
  ];

  return (
    <section
      className="relative mx-auto w-full max-w-[1120px] h-[634px]"
      data-node-id="1:685"
    >
      <h2
        className="font-['DM_Sans',sans-serif] font-normal text-[51px] leading-[67.2px] tracking-[1.12px] text-[#05051e]"
        data-node-id="1:734"
      >
        We have a lot to say
      </h2>
      <p
        className="mt-[19px] font-['DM_Sans',sans-serif] font-normal text-[24px] leading-[33.6px] text-[#05051e]"
        data-node-id="1:735"
      >
        Articles about human-centered design by members of the Indi team.
      </p>

      <div className="mt-[53px] grid grid-cols-3 gap-[32px]" data-node-id="1:686">
        {articles.map((article) => (
          <a
            key={article.id}
            href={article.href}
            target="_blank"
            rel="noreferrer"
            className="group relative h-[405px] bg-[#3098f3] p-[40px] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            data-node-id={article.id}
          >
            <div>
              <div className={article.iconClass}>
                <img alt="" className="block size-full max-w-none" src={article.icon} />
              </div>
              <h3 className="mt-[21px] font-['DM_Sans',sans-serif] font-normal text-[24px] leading-[33.6px] text-white">
                {article.title}
              </h3>
            </div>
            <div className="flex items-center justify-end gap-[12px]">
              <span className="font-['DM_Sans',sans-serif] text-[16px] leading-[33.6px] uppercase text-[#fc0] group-hover:underline">
                Read in Medium
              </span>
              <img alt="" className="w-[18px] h-[20px]" src="/assets/05cb0b9ee0bac380.svg" />
            </div>
          </a>
        ))}
      </div>

      <div className="mt-[32px] flex items-center justify-end gap-[12px]">
        <img alt="" className="w-[24px] h-[25px]" src="/assets/a6f75ddea5ad5219.svg" />
        <a
          href="https://medium.com"
          target="_blank"
          rel="noreferrer"
          className="font-['DM_Sans',sans-serif] text-[18px] leading-[23.4px] text-[#05051e] hover:text-[#3098f3] transition-colors"
        >
          Discover all the articles
        </a>
      </div>
    </section>
  );
}
