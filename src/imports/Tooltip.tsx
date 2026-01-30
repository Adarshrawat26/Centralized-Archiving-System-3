function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[36px] not-italic relative shrink-0 text-[#0f172a] text-[30px] tracking-[-0.225px] w-full whitespace-pre-wrap">Colors</p>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#0f172a] col-1 content-stretch flex items-center justify-center ml-0 mt-0 px-[16px] py-[8px] relative rounded-[6px] row-1 w-[96px]" data-name="button">
      <a className="block font-['Inter:Medium',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" href="https://tailwindcss.com/docs/customizing-colors">
        <p className="[text-decoration-skip-ink:none] cursor-pointer decoration-solid leading-[24px] underline">View docs</p>
      </a>
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0">
      <Button />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[45px] items-start relative shrink-0 w-full">
      <Frame2 />
      <Group />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0">
      <Frame1 />
      <div className="h-0 relative shrink-0 w-[728px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 728 1">
            <line id="Line 2" stroke="var(--stroke-0, #E2E8F0)" x2="728" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Info() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">50</p>
      <p className="relative shrink-0 text-[#94a3b8]">#f8fafc</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#f8fafc] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info />
    </div>
  );
}

function Palette() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame3 />
    </div>
  );
}

function Info1() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">100</p>
      <p className="relative shrink-0 text-[#94a3b8]">#f1f5f9</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#f1f5f9] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info1 />
    </div>
  );
}

function Palette1() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame4 />
    </div>
  );
}

function Info2() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">200</p>
      <p className="relative shrink-0 text-[#94a3b8]">#e2e8f0</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#e2e8f0] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info2 />
    </div>
  );
}

function Palette2() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame5 />
    </div>
  );
}

function Info3() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">300</p>
      <p className="relative shrink-0 text-[#94a3b8]">#cbd5e1</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#cbd5e1] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info3 />
    </div>
  );
}

function Palette3() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame6 />
    </div>
  );
}

function Info4() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">400</p>
      <p className="relative shrink-0 text-[#94a3b8]">#94a3b8</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#94a3b8] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info4 />
    </div>
  );
}

function Palette4() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame7 />
    </div>
  );
}

function Info5() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">500</p>
      <p className="relative shrink-0 text-[#94a3b8]">#64748b</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#64748b] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info5 />
    </div>
  );
}

function Palette5() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame8 />
    </div>
  );
}

function Info6() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">600</p>
      <p className="relative shrink-0 text-[#94a3b8]">#475569</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#475569] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info6 />
    </div>
  );
}

function Palette6() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame9 />
    </div>
  );
}

function Info7() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">700</p>
      <p className="relative shrink-0 text-[#94a3b8]">#334155</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#334155] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info7 />
    </div>
  );
}

function Palette7() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame10 />
    </div>
  );
}

function Info8() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">800</p>
      <p className="relative shrink-0 text-[#94a3b8]">#1e293b</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#1e293b] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info8 />
    </div>
  );
}

function Palette8() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame11 />
    </div>
  );
}

function Info9() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start leading-[16px] not-italic relative shrink-0 text-[12px]" data-name="info">
      <p className="relative shrink-0 text-black">900</p>
      <p className="relative shrink-0 text-[#94a3b8]">#0f172a</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-0">
      <div className="bg-[#0f172a] h-[40px] rounded-[3px] shrink-0 w-[55px]" data-name="slate-50" />
      <Info9 />
    </div>
  );
}

function Palette9() {
  return (
    <div className="h-[81px] relative shrink-0 w-[55px]" data-name="palette">
      <Frame12 />
    </div>
  );
}

function RowOfColors() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="row of colors">
      <Palette />
      <Palette1 />
      <Palette2 />
      <Palette3 />
      <Palette4 />
      <Palette5 />
      <Palette6 />
      <Palette7 />
      <Palette8 />
      <Palette9 />
    </div>
  );
}

function Slate() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="slate">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[14px] text-black w-[63px] whitespace-pre-wrap">Slate</p>
      <RowOfColors />
    </div>
  );
}

export default function Tooltip() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[64px] items-center pb-[64px] pt-[32px] px-[32px] relative size-full" data-name="Tooltip">
      <Frame />
      <Slate />
    </div>
  );
}