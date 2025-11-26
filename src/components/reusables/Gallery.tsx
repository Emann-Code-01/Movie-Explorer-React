import { useState } from "react";
import GalleryModal from "./GalleryModal.tsx";

interface GalleryProps {
  title: string;
  description: string;
  imageThumb: string;
  category: string;
}

export default function Gallery({ title, description, imageThumb, category }: GalleryProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <li
        onClick={() => setOpen(true)}
        className="bg-[#d5cfcfdd] rounded-xl overflow-hidden cursor-pointer transition-all duration-500 shadow-[0_4px_10px_#0000001a] hover:translate-y-[-5px] ease-out hover:shadow-[0_10px_20px_#00000026] space-y-2 pb-3"
      >
        <img className="w-full h-3/5 block object-cover" src={imageThumb} alt={title} />
        <div className="p-3.5 space-y-2">
          <h3 className="font-semibold mb-1.5 text-[#2c3e50]">{title}</h3>
          <h5 className="capitalize text-sm font-medium text-[#7f8c8d] inline-block py-1 px-2.5 bg-[#f0f2f5] rounded-2xl">
            {category}
          </h5>
          <span>
            <p className="text-base text-[#7f8c8d] [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden">
              {description}
            </p>
          </span>
        </div>
      </li>

      <GalleryModal isOpen={open} onClose={() => setOpen(false)} title={title}>
        <img src={imageThumb} alt={title} className="rounded-lg mb-3 w-full" />

        <h4 className="text-base font-sans font-medium text-white/90 mb-1 capitalize">
          Category: <span className="font-bold text-lg"><em>{category}</em></span>
        </h4>

        <p className="text-white/70 leading-relaxed">
          {description}
        </p>
      </GalleryModal>
    </>
  );
}
