export default function Body() {
    return (
        <div className="flex justify-center p-4 gap-4 flex-1 font-[AlanSansLight]">
            <div className="flex flex-col flex-1 bg-white rounded-[10px] border-zinc-300 border-1">
                <h2 className="bg-[#fff5fc] rounded-t-[10px] text-center font-bold text-pink-300">What is the Cold Leads Finder?</h2>
                <p>Find prospects</p>
                <h2 className="bg-[#fff5fc] text-center font-bold text-pink-300">How to use the Cold Leads Finder?</h2>
                <p>Steps...</p>
            </div>
            <div className="flex flex-col flex-1 bg-white rounded-[10px] border-zinc-300 border-1">
                <h2 className="text-center bg-[#fff5fc] font-bold rounded-t-[10px] text-pink-300">Search Results</h2>
                <p>Your results will appear here.</p>
            </div>
        </div>
    );
}