import Image from "next/image"

export function HeroPortrait() {
  return (
    <div
      className="absolute top-[27.5%] left-1/2 z-20 h-[clamp(29rem,56vh,33.5rem)] w-[clamp(20rem,21.5vw,23rem)] -translate-x-1/2 overflow-hidden bg-[#d7d7d4]"
    >
      <Image
        src="/images/luca-doncic.jpeg"
        alt="Luka Doncic seated courtside"
        fill
        priority
        sizes="370px"
        className="object-cover object-center"
      />
    </div>
  )
}
