import { SpaceY } from "@/components/utils/space";
import { cn } from "@/lib/cn";
import { Link } from "react-router";

export const Introduction = () => {
    return (
        <>
            <div className="relative w-full text-dark-black dark:text-light-white text-start justify-start flex flex-col">
                <p>
                    I am an electrical engineer, researcher, and PhD candidate
                </p>
                <p className="relative space-y-3 text-base">
                    at the
                    <Link
                        to="https://motor.fel.cvut.cz/"
                        className="w-fit inline-flex items-center ml-2 rounded-lg dark:bg-neutral-900 dark:hover:bg-neutral-800 bg-zinc-100 hover:bg-zinc-200 transition-colors ease-in-out px-2 py-0.5 text-sm"
                    >
                        <span className="hidden md:flex">
                            Department of Electric Drives and Traction
                        </span>
                        <span className="md:hidden flex">EDT</span>
                        <img
                            src="/assets/images/misc/logo-k13114.svg"
                            width={20}
                            height={20}
                            alt="Logo Department of Electric Drives and Traction"
                            className="ml-2"
                        />
                    </Link>
                    ,
                    <Link
                        to="https://fel.cvut.cz"
                        className="w-fit inline-flex items-center ml-2 rounded-lg dark:bg-neutral-900 dark:hover:bg-neutral-800 bg-zinc-100 hover:bg-zinc-200 transition-colors ease-in-out px-2 py-0.5 text-sm"
                    >
                        <span className="hidden md:flex">
                            Faculty of Electrical Engineering
                        </span>
                        <span className="md:hidden flex">FEE</span>
                        <img
                            src="/assets/images/misc/logo-cvut-fel.webp"
                            width={20}
                            height={20}
                            alt="Logo CTU FEE"
                            className="ml-2"
                        />
                    </Link>
                    ,
                    <Link
                        to="https://www.cvut.cz"
                        className="w-fit inline-flex items-center ml-2 rounded-lg dark:bg-neutral-900 dark:hover:bg-neutral-800 bg-zinc-100 hover:bg-zinc-200 transition-colors ease-in-out px-2 py-0.5 text-sm"
                    >
                        <span className="hidden md:flex">
                            Czech Technical University
                        </span>
                        <span className="md:hidden flex">CTU</span>
                        <img
                            src="/assets/images/misc/logo-cvut.svg"
                            width={35}
                            height={35}
                            alt="Logo CTU"
                            className="ml-2"
                        />
                    </Link>{" "}
                    in Prague.
                </p>
            </div>

            <SpaceY mt={"mt-8"} />

            <div className="flex flex-col w-full relative space-y-5 text-start justify-start text-dark-black dark:text-light-white">
                <p>
                    My research focuses on advanced control strategies for electric
                    drives, particularly sensorless control of synchronous
                    reluctance machines, nonlinear mathematical modelling,
                    modulation techniques, and control optimisation. My technical
                    interests also extend to embedded systems, microcontrollers,
                    FPGAs, and the development of simulation and virtual
                    prototyping environments. Alongside my research, I teach
                    courses related to microprocessors and digital control of
                    electric drives.
                </p>

                <p>
                    Outside academia, I enjoy developing software and web
                    applications, programming in Rust, experimenting with
                    emerging technologies, and building and managing Linux-based
                    infrastructure. I also have a strong interest in artificial
                    intelligence, financial markets, investing, and photography.
                </p>
            </div>
        </>
    );
};
