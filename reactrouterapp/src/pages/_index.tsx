import { PageTitle } from "../components/layout/navigation/pageTitle";
import { Introduction } from "../components/page/home/introduction";
import { SpaceY } from "../components/utils/space";
import { pageMeta } from "@/lib/pageMeta";

export function meta() {
    return pageMeta({
        title: "Petr Zakopal",
        description: "PhD student at CTU FEE.",
        url: "/",
    });
}

function Page() {
    return (
        <>
            <PageTitle title={"hello,"} />
            <SpaceY mt={"mt-5"} />
            <div className="w-full items-center justify-start flex flex-col text-center text-dark-black dark:text-light-white">
                <Introduction />
            </div>
        </>
    )
}

export default Page;
