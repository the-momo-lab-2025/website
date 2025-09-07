import React, { useEffect } from "react";
import Bg from '../../assets/momo-pattern.png'
import one from '../../assets/reviews/one.png'
import two from '../../assets/reviews/two.png'
import three from '../../assets/reviews/three.png'
import four from '../../assets/reviews/four.png'
import five from '../../assets/reviews/five.png'
import six from '../../assets/reviews/six.png'
import seven from '../../assets/reviews/seven.png'

const reviews = [
    one,two,three,four,five,six,seven
];

export default function CustomerReviews() {

    return (
        <section className="py-8 bg-red-50 bg-contain" style={{ backgroundImage: `url(${Bg})` }}>
            <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
                <h2 className="text-2xl lg:text-3xl my-3 font-bold csm-ft-secondary text-red-700 " >TESTIMONIALS</h2>
                <h2 className="text-3xl md:text-4xl font-bold csm-ft-primary leading-relaxed text-red-700 mb-12">
                    What <span className="text-yellow-600" >Bangalore</span> Loves About Us
                </h2>
            </div>
            <div className="columns-1 md:columns-2 px-4 lg:px-8" >
                {
                    reviews?.map((review,index)=>{
                        return(
                            <img className="my-3 rounded-2xl" key={index} src={review} alt="Best momo shop in bangalore | The momo lab"/>
                        )
                    })
                }
            </div>
        </section>
    );
}
