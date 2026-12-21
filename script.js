const nav = document.querySelector("nav");

nav.addEventListener("mouseenter", function () {
    // console.log("hello ")

    //creating the timeline
    let tl = gsap.timeline();
    tl.to(".nav-bottom",{
        height: "25vh",
        duration: 0.5
    })

    tl.to("nav h5", {
        display: "block",
        duration: 0.1
    })

    tl.from(".nav-part2 h5 span",{
        y: 25,
    stagger:{
        amount: 0.5,
    }
    })
})