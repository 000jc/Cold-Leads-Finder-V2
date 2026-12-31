import { useState } from "react";

export default function Header({
    onSearch,
    nicheQuery,
    setNicheQuery,
    locationQuery,
    setLocationQuery
    }) {

    return (
        <header className="bg-linear-to-b from-[#ffcff0] to-[#f7bee6] p-1.5 shadow-md">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="font-[MomoTrustDisplayRegular] text-white text-[1.8rem] scale-y-120 cursor-default">COLD LEADS FINDER</h1>
                </div>
                <div className="text-[1rem] font-[AlanSansLight] space-x-2 flex items-center">
                    <button className="text-white text-[2rem]">▾</button>
                    <input 
                        type="text" 
                        placeholder="niche" 
                        value={nicheQuery}
                        onChange={(e) => setNicheQuery(e.target.value)}
                        className="focus:outline-none text-black placeholder:text-slate-400 bg-white rounded-[10px] p-1 w-70 border-zinc-300 border-1"
                        />
                    <input 
                        type="text" 
                        placeholder="location" 
                        value={locationQuery}
                        onChange={(e) => setLocationQuery(e.target.value)}
                        className="focus:outline-none text-black placeholder:text-slate-400 bg-white rounded-[10px] p-1 border-zinc-300 border-1"
                        />
                    <button 
                        type="button"
                        onClick={onSearch} 
                        className="text-white text-[1.5rem] cursor-pointer">🔍︎</button>
                </div>
            </div>
        </header>
    );
}