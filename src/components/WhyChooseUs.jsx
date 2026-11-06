const advantages=[

{
icon:"history_edu",
title:"Experience",
text:"Three decades of handling the world's most demanding engineering challenges across five continents."
},

{
icon:"verified",
title:"Quality",
text:"Precision is our baseline. Every bolt, circuit, and calculation meets rigorous international standards."
},

{
icon:"health_and_safety",
title:"Safety",
text:"A zero-incident culture driven by advanced monitoring technology and strict safety protocols."
},

{
icon:"handshake",
title:"Client-focused",
text:"Custom-tailored solutions that prioritize your long-term operational efficiency and ROI."
}

];


function WhyChooseUs(){

return (

<section className="py-24 px-8 max-w-7xl mx-auto">


<div className="text-center mb-16">

<span className="text-[#F2994A] uppercase tracking-widest text-sm font-bold">
THE STRUCTURA ADVANTAGE
</span>


<h2 className="text-4xl font-bold text-[#0C4059] mt-3">
Why Partners Choose Us
</h2>


</div>



<div className="grid md:grid-cols-4 gap-6">


{
advantages.map((item,index)=>(


<div
key={index}
className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition"
>


<div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-6">

<span className="material-symbols-outlined text-3xl text-[#0C4059]">
{item.icon}
</span>

</div>



<h3 className="text-xl font-bold text-[#0C4059] mb-4">
{item.title}
</h3>


<p className="text-gray-600">
{item.text}
</p>


</div>


))
}


</div>


</section>

)

}


export default WhyChooseUs;