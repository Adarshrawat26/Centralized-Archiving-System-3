export default function Frame() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-[#0f172a] h-[40px] left-0 rounded-[4px] top-0 w-[93px]" />
      <div className="absolute bg-[#ef4444] h-[40px] left-0 rounded-[4px] top-[112px] w-[110px]" />
      <div className="absolute bg-[#dc2626] h-[40px] left-0 rounded-[4px] top-[164px] w-[110px]" />
      <div className="absolute bg-[#334155] h-[40px] left-0 rounded-[4px] top-[52px] w-[93px]" />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[16px] not-italic text-[14px] text-white top-[8px]">Continue</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[16px] not-italic text-[14px] text-white top-[120px]">{`Destructive `}</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[16px] not-italic text-[14px] text-white top-[172px]">{`Destructive `}</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[16px] not-italic text-[14px] text-white top-[60px]">Continue</p>
    </div>
  );
}