


export function Header() {
    return (

        <header className="flex px-2 py-4 bg-zinc-900 text-white">
            <div className="flex items-center justify-between w-full mx-auto max-w-7xl">
                <a href="/">
                    Prado Calçados
                </a>
                <nav>
                    <ul className="flex items-center justify-center  gap-2">
                        <a href="/">
                            Home
                        </a>
                        <a href="/posts">
                            Post
                        </a>
                        <a href="/dashboard">
                            Dashboard
                        </a>

                    </ul>
                </nav>
            </div>
        </header>
    )
}