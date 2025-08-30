import React from 'react'
import gallery1 from "../../assets/gallery/gallery1.png";
import gallery2 from "../../assets/gallery/gallery2.png";
import gallery3 from "../../assets/gallery/gallery3.png";
import gallery4 from "../../assets/gallery/gallery4.png";
import gallery5 from "../../assets/gallery/gallery5.png";
import gallery6 from "../../assets/gallery/gallery6.png";
import gallery7 from "../../assets/gallery/gallery7.png";
import gallery8 from "../../assets/gallery/gallery8.png";
import gallery9 from "../../assets/gallery/gallery9.png";
import gallery10 from "../../assets/gallery/gallery10.png";
import gallery11 from "../../assets/gallery/gallery11.png";
import gallery12 from "../../assets/gallery/gallery.png";



export default function Gallery() {

    const images = [gallery1, gallery2, gallery5, gallery6, gallery7, gallery8, gallery9, gallery10, gallery11, gallery12]

    return (
        <div className='w-full px-4 lg:px-8 py-12 bg-white columns-1 md:columns-3 lg:columns-4 gap-4' >
            <div className='mb-12' >
                <h3 className='text-4xl csm-ft-primary text-red-500 ' ><span className='text-yellow-600' >Momo</span> Moments</h3>
                <p className='text-2xl my-3 csm-ft-secondary' >Let's make some <span className='text-red-700' >Momo</span>ries</p>
            </div>
            {
                    images?.map((images,index)=>{
                        return(
                            <img className='h-fit rounded-xl break-inside-avoid w-full mb-4' loading='lazy' key={index} src={images} alt='The Momo Lab - Bangalore' />
                        )
                    })
                }
        </div>
    )
}
