let counter = 0;
const counterLoader = document.querySelector(".loaderCounter");

const interval = setInterval(() => {
    counterLoader.textContent = `${counter}%`;

    
    if(counter === 100){
        clearInterval(interval);
        gsap.to('.loaderCounter',{
            y:40,
            opacity:0,
            duration: 0.9,
            ease :"power2.out",
            onComplete : () => {
                handleLandinganimation();
            },
        })
        
    }
    counter++


   
},20);

const handleLandinganimation = () => {
    const tl = gsap.timeline();

    tl.to('.loader',{
        yPercent : 100,
        duration : 1.2,
        ease : "expo.out",
    }).from('.imager img',{
        scale :1.2,
        duration : 2,
        ease : "power3.out",
    },"< ")
    .from('.containtDiv h1',{
        y :200,
        duration :1.0,
        ease : "power3.out",
    },"-=1.3")
    .from('.containtDiv h2',{
        y :200,
        duration :0.5,
        ease : "power3.out",
    },"-=1.2")
    
};