import { useState } from "react";
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import MajorText from "../Ui/MajorText"
import ResourceList from '../Ui/ResourceList';


const RESOURCES = [


    {
        id: 1,
        title: "Resources For Player",
        resources: [
                {
                    title: 'WESPA Rules Version 4',
                    path: 'https://www.wespa.org/wesparulesv4.pdf',
                },

                {
                    title: 'PANASA Result Slip',
                    path: '/docs/result_slip.pdf',
                },

                {
                    title: 'Zyzzyva',
                    path: 'https://www.collinsdictionary.com/games/scrabble/tools',
                },

                {
                    title: 'Quackle',
                    path: 'http://people.csail.mit.edu/jasonkb/quackle/',
                },
        ],

    }
];

function Resource() {

    const [open, setOpen] = useState(1);
    const handleOpen = (value) => {
        setOpen(open === value ? 0 : value);
    };

   
    return (
        <section className={`bg-lightash w-full block lg:flex lg:justify-center items-center flex-col lg:py-16 px-6`}>
           
            <MajorText miniText={`Helpful Guides For Players `} majorText={`Resources`} smallTitle={`text-black`} title={`text-sitered`}/>


             <div className="lg:w-[85%] lg:mx-auto">
                {
                    RESOURCES.map((item, i) => (
                        <ResourceList key={i} {...item} accordionOpen={open} handleOpen={() => handleOpen(item.id)}/>
                    ))
                }
             </div> 

             <div className='py-6 lg:mt-4 flex justify-center'>
                <Link
                    href="/resources"
                    className="inline-flex items-center gap-3 rounded-full bg-black hover:bg-siteyellow text-white hover:text-black pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-md group"
                >
                    <span>View More Resources</span>
                    <span className="w-8 h-8 rounded-full bg-siteyellow group-hover:bg-black text-black group-hover:text-siteyellow flex items-center justify-center">
                        <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                </Link>
            </div>      

        </section>
    )
}

export default Resource