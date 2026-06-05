import { Section } from "../../components/layout/Section";
import BaseButton from "../../components/UI/BaseButton";
import Pill from "../../components/UI/Pill";
import heroBgImg from "../../assets/lodestar_landing_background_transparent.png";
import { LuArrowRight } from "react-icons/lu";

const HomeHero = () => {
    const heroStats = [
        {
            key: 'Wells Monitored',
            value: '1,240+'
        },
        {
            key: 'Active Sites',
            value: '38'
        },
        {
            key: 'Data Uptime',
            value: '99.97%'
        },
        {
            key: 'Subpart CF Ready',
            value: 'EPA'
        },
    ]

    return (
        <Section id="home-hero" size="xl" spacing="lg" style={{backgroundImage: `url(${heroBgImg})`}} className="bg-cover bg-center border-b border-gray-300">
            <div className="flex items-start flex-col">
                <Pill className="font-normal text-[14px] tracking-wider">
                    v3.2 · LFG telemetry release
                </Pill>
                <h1 className="mt-6 max-w-4xl text-5xl! font-semibold leading-[1.05] tracking-tight md:text-6xl! space-grotesk">
                    Operational intelligence for landfill & gas operators.
                </h1>
                <span className="max-w-2xl text-lg text-muted-foreground">
                    Lodestar consolidates wellhead readings, flare data, Title V reporting and site inspections into a single technical dashboard — built for engineers, not spreadsheets.
                </span>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                    <BaseButton className="h-11 group">
                        Sign into dashboard
                        <LuArrowRight className="transition-transform group-hover:translate-x-0.5" /> 
                    </BaseButton>
                    <BaseButton variant="secondary" className="h-11">Explore the platform</BaseButton>
                </div>
                <dl className="w-full mt-20 grid grid-cols-2 overflow-hidden rounded-lg border border-gray-300 bg-white md:grid-cols-4">
                    {heroStats.map((stat) => (
                        <div key={stat.key} className="flex flex-col p-4 md:p-6 md:border-r border-gray-300 last:border-none odd:border-r odd:border-gray-300 md:odd:border-r [&_div:nth-last-child(-n+2)]:border-t [&_div:nth-last-child(-n+2)]:border-gray-300">
                            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{stat.key}</span>
                            <span className="mt-2 font-display text-3xl font-semibold text-black space-grotesk">{stat.value}</span>
                        </div>
                    ))}
                </dl>
            </div>
        </Section>
    )
}

export default HomeHero;