import { cn } from "@/lib/utils"

interface ImageSource {
  src: string
  alt: string
}

interface ShowImageListItemProps {
  text: string
  images: [ImageSource, ImageSource]
}

function RevealImageListItem({ text, images }: ShowImageListItemProps) {
  const container = "absolute right-8 -top-1 z-40 h-20 w-16"
  const effect =
    "relative duration-500 delay-100 shadow-none group-hover:shadow-xl scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 group-hover:w-full group-hover:h-full w-16 h-16 overflow-hidden transition-all rounded-md"

  return (
    <div className="group relative h-fit w-fit overflow-visible py-8">
      <h1 className="text-7xl font-black text-black transition-all duration-500 group-hover:opacity-40">
        {text}
      </h1>
      <div className={container}>
        <div className={effect}>
          <img
            alt={images[1].alt}
            src={images[1].src}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <div
        className={cn(
          container,
          "translate-x-0 translate-y-0 rotate-0 transition-all delay-150 duration-500 group-hover:translate-x-6 group-hover:translate-y-6 group-hover:rotate-12",
        )}
      >
        <div className={cn(effect, "duration-200")}>
          <img
            alt={images[0].alt}
            src={images[0].src}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}

function RevealImageList() {
  const items: ShowImageListItemProps[] = [
    {
      text: "Detection",
      images: [
        {
          src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "AI Detection Dashboard",
        },
        {
          src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Data Analytics",
        },
      ],
    },
    {
      text: "Verification",
      images: [
        {
          src: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Blockchain Verification",
        },
        {
          src: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Security Shield",
        },
      ],
    },
    {
      text: "Disbursement",
      images: [
        {
          src: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=200&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Digital Payments",
        },
        {
          src: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=200&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Cryptocurrency",
        },
      ],
    },
  ]

  return (
    <div className="flex flex-col gap-1 rounded-sm bg-white px-8 py-4">
      <h3 className="text-sm font-black uppercase text-gray-600">
        Our Protocol
      </h3>
      {items.map((item, index) => (
        <RevealImageListItem key={index} text={item.text} images={item.images} />
      ))}
    </div>
  )
}

export { RevealImageList }