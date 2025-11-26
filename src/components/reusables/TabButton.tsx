// @ts-nocheck
export default function TabButton({ children, onSelect, isSelected }) {
    return (
        <li>
            <button className={isSelected ? 'bg-[#3498db] text-white border-[#3498db] shadow-[0_10px_50px_-12px_#3498db80] border rounded-3xl py-2 px-4 hover:border-[#3498db80] transition-all duration-300 font-medium' : 'bg-white hover:bg-[#3498dba7] hover:text-white hover:shadow-[0_10px_50px_-12px_#3498db80] border-[#ddd] rounded-3xl py-2 px-4 cursor-pointer hover:border-[#3498db80] transition-all duration-300 font-medium'}
                onClick={onSelect}
            >
                {children}
            </button>
        </li>
    );
}
