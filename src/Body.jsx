export default function Body({
    results,
    nicheQuery,
    locationQuery
    }) {
    return (
        <div className="flex justify-center p-4 gap-4 flex-1 font-[AlanSansLight]">
            <div className="flex flex-col flex-1 bg-white rounded-[10px] border-zinc-300 border-1">
                <h2 className="bg-[#fff5fc] rounded-t-[10px] text-center font-bold text-pink-300">What is the Cold Leads Finder?</h2>
                <p className="p-2">Find prospects easily using the Cold Leads Finder! Enter a business niche/category and your target location to reveal company leads and contact details. </p>
                <p className="p-2">No more spending hours on manual prospecting.</p>

                <h2 className="bg-[#fff5fc] text-center font-bold text-pink-300">How to use the Cold Leads Finder?</h2>
                <p className="p-2">1. Enter a business category/niche into the first search field (e.g., plumbers, marketing, agencies, cafes).</p>
                <p className="p-2">2. Set your target location into the second search field. Search by city, state, city and state, or country.</p>
                <p className="p-2">3. Click the search button and browse your leads in the search results panel.</p>
            </div>

            <div className="flex flex-col flex-3 bg-white rounded-[10px] border-zinc-300 border-1">
                <h2 className="text-center bg-[#fff5fc] font-bold rounded-t-[10px] text-pink-300">Search Results</h2>

                <div>
                    {!results?.businesses ? (
                    <p className="p-2">Your results will appear here. Input your desired business niche and location!</p>
                    ) : results.length === 0? (
                        <p className="p-2">No results found</p> 
                    ) : (
                        <div className="flex flex-wrap gap-2 p-4">
                            {results.businesses.map((item,index) => (
                                <div key={item.id || index} className="bg-[#ededed] p-4 border-zinc-300 border-2 rounded-[10px] flex flex-col gap-4">
                                    <h2 className="bg-zinc-300 text-[1.2rem] p-2 rounded-[20px] text-center font-extrabold">{item.name}</h2>
                                    <p className="uppercase text-zinc-500">{item.category}</p>

                                    {item?.address ? (
                                        <a
                                        className="bg-zinc-200 p-1 rounded-[10px]"
                                        href={`https://google.com/search?q=${encodeURIComponent(item.address)}`} target="_blank">{item.address}</a>
                                    ) : (
                                        <p>Business address unlisted</p>
                                    )}

                                    {item?.phone ? (
                                        <p>{item.phone}</p>
                                    ) : (
                                        <p>Business phone unlisted</p>
                                    )}

                                    {item?.website ? (
                                        <a 
                                        className="bg-zinc-200 p-1 rounded-[10px]"
                                        href={item.website} target="_blank">{item.website}</a>
                                    ) : (
                                        <p>Business website unlisted</p>
                                    )}

                                    {item?.email ? (
                                        <a 
                                        className="bg-zinc-200 p-1 rounded-[10px]"
                                        href={`mailto:${item.email}`} target="_blank">{item.email}</a>
                                    ) : (
                                        <p>Business email unlisted</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>

    );
}