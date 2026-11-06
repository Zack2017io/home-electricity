function Stats(){

const stats=[
{
number:"30+",
title:"Years of Experience"
},
{
number:"1.2k",
title:"Projects Completed"
},
{
number:"24",
title:"Countries Served"
},
{
number:"500+",
title:"Expert Engineers"
}
];


return (

<section className="bg-[#00293D] py-16">

<div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">


{
stats.map((item,index)=>(

<div key={index} className="p-4">

<h2 className="text-[#F2994A] text-5xl font-extrabold">
{item.number}
</h2>

<p className="text-white/70 uppercase tracking-widest text-xs mt-3">
{item.title}
</p>

</div>

))
}


</div>

</section>

)

}


export default Stats;