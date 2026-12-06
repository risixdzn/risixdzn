import { readme } from "@/lib/readme";

// Local preview of the README, laid out at the width GitHub gives a profile README.
export default function Home() {
    return (
        <main style={{ maxWidth: 838, margin: "48px auto", padding: "0 16px" }}>
            <style>{`
                :root{color-scheme:light dark}
                body{margin:0;background:#fff}
                @media (prefers-color-scheme: dark){body{background:#0d1117}}
                main img{border:0}
            `}</style>
            <div dangerouslySetInnerHTML={{ __html: readme("") }} />
        </main>
    );
}
