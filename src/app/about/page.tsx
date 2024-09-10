
"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { FaHtml5, FaCss3, FaJs, FaJava, FaPython, FaReact, FaNodeJs, FaGit } from "react-icons/fa6";
import { SiNextdotjs, SiKotlin, SiTailwindcss, SiBootstrap, SiReactbootstrap, SiExpress, SiTypescript, SiFastify, SiDjango, SiVisualstudiocode, SiIntellijidea, SiPycharm, SiRust } from "react-icons/si";
const skills = {
    title: "My skills",
    description: "",
    skillList:[
        {
            icon: <FaHtml5/>,
            name: "html5"
        },
        {
            icon: <FaCss3/>,
            name: "css3"
        },
        {
            icon: <FaJs/>,
            name: "javascript"
        },
        {
            icon: <SiTypescript/>,
            name: "typescript"
        },
        {
            icon: <FaJava/>,
            name: "java"
        },
        {
            icon: <SiKotlin/>,
            name: "kotlin"
        },
        {
            icon: <FaPython/>,
            name: "python"
        },
        {
            icon: <SiDjango/>,
            name: "django"
        },
        {
            icon: <FaReact/>,
            name: "react"
        },
        {
            icon: <SiNextdotjs/>,
            name: "nextjs"
        },
        {
            icon: <SiExpress/>,
            name: "express.js",
        },
        {
            icon: <SiFastify/>,
            name: "fastify"
        },
        {
            icon: <FaNodeJs/>,
            name: "node.js"
        },
        {
            icon: <SiTailwindcss/>,
            name: "tailwind.css"
        },
        {
            icon: <SiBootstrap/>,
            name: "bootstrap"
        },
        {
            icon: <SiReactbootstrap/>,
            name: "react-bootstrap"
        },
        {
            icon: <SiRust/>,
            name: "rust"
        },
    ]
}

const tools = {
    title: "Tools that I use",
    description: "",
    toolList: [
        {
            icon: <FaGit/>,
            name: "git"
        },
        {
            icon: <SiVisualstudiocode/>,
            name: "visual studio code"
        },
        {
            icon: <SiIntellijidea/>,
            name: "IntellIJ Idea"
        },
        {
            icon: <SiPycharm/>,
            name: "PyCharm"
        },
    ]
}

const About = () => {
    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0">
            <div className="container mx-auto">
                <Tabs defaultValue="skills" className="flex flex-col xl:flex-row gap-[60px]">
                    <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
                        <TabsTrigger value="skills">Skills</TabsTrigger>
                        <TabsTrigger value="tools">Tools</TabsTrigger>
                    </TabsList>
                    <div className="min-h-[70vh] w-full">
                        <TabsContent value="skills" className="w-full">
                            <div className="flex flex-col gap-[30px]">
                                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                                    <h3 className="text-4xl font-bold">{skills.title}</h3>
                                    <p className="max-w-[600px] mx-auto xl:mx-0">{skills.description}</p>
                                </div>
                                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:gap-[30px] gap-4">
                                    {skills.skillList.map((skill, index) => {
                                        return (
                                        <li key={index}><TooltipProvider>
                                        <Tooltip delayDuration={100}>
                                            <TooltipTrigger className="w-full h-[150px] rounded-xl bg-[#232329] flex justify-center items-center group">
                                                <div className="text-6xl group-hover:text-accent transition-all duration-300">
                                                    {skill.icon}
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p className="capitalize">{skill.name}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider></li>
                                        
                                        )
                                    })}
                                </ul>
                            </div>
                        </TabsContent>
                        <TabsContent value="tools" className="w-full">
                            <div className="flex flex-col gap-[30px]">
                                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                                    <h3 className="text-4xl font-bold">{tools.title}</h3>
                                    <p className="max-w-[600px] mx-auto xl:mx-0">{tools.description}</p>
                                </div>
                                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:gap-[30px] gap-4">
                                    {tools.toolList.map((tool, index) => {
                                        return (
                                        <li key={index}><TooltipProvider>
                                        <Tooltip delayDuration={100}>
                                            <TooltipTrigger className="w-full h-[150px] rounded-xl bg-[#232329] flex justify-center items-center group">
                                                <div className="text-6xl group-hover:text-accent transition-all duration-300">
                                                    {tool.icon}
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p className="capitalize">{tool.name}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider></li>
                                        
                                        )
                                    })}
                                </ul>
                            </div>
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
    </div>
    )
};

export default About;