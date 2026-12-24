export default function Header() {
    return (
        <header className="bg-pink-50">
            <div className="flex justify-between">
                <div>
                    <h1>Cold Leads Finder</h1>
                </div>
                <div>
                    <button>▾</button>
                    <input type="text" placeholder="Niche"/>
                    <input type="text" placeholder="Location"/>
                    <button>⌕</button>
                </div>
            </div>
        </header>
    );
}