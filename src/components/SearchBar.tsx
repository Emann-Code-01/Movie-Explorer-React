export default function SearchBar() {
    return (
        <div className="flex items-center justify-center my-7"><input type="text" className="w-96 py-2.5 px-3.5 border focus:border-[#3498db] bg-white outline-none hover:bg-[#f5f5f5] transition-transform duration-500 border-[#ddd] rounded-3xl text-sm focus:shadow-[0_0_5px_#3498db80] ease-out hover:scale-[1.02]" id="searchInput" placeholder="Search images..." /></div>
    );
}