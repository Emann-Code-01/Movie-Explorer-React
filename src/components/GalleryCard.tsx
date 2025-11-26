import Gallery from "./reusables/Gallery.tsx";

export default function GalleryCard({ items }) {
    return (
        <section>
            <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">
                {items.map((conceptItem) => (
                    <Gallery key={conceptItem.id} {...conceptItem} />
                ))}
            </ul>
        </section>
    );
}
