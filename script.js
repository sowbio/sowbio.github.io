 /* ==========================================================
   OUSMANE SOW — SCIENTIFIC PORTFOLIO
   script.js

   Animations:
   - biological particles
   - stylized microorganisms
   - animated DNA double helix
   - section appearance on scroll
   ========================================================== */


/* ==========================================================
   1. CANVAS INITIALIZATION
   ========================================================== */

const canvas =
    document.getElementById("bio-canvas");

const ctx =
    canvas.getContext("2d");

let width;
let height;


/*
   Adjust the canvas to the browser window.
*/

function resizeCanvas() {

    width =
        canvas.width =
        window.innerWidth;

    height =
        canvas.height =
        window.innerHeight;
}


window.addEventListener(
    "resize",
    resizeCanvas
);

resizeCanvas();


/* ==========================================================
   2. BIOLOGICAL PARTICLES
   ========================================================== */

class Particle {

    constructor() {

        this.reset();

    }


    reset() {

        this.x =
            Math.random() * width;

        this.y =
            Math.random() * height;


        this.radius =
            Math.random() * 2.3 + 0.7;


        this.speedX =
            (Math.random() - 0.5)
            * 0.22;

        this.speedY =
            (Math.random() - 0.5)
            * 0.22;


        this.opacity =
            Math.random() * 0.35
            + 0.08;

    }


    update() {

        this.x +=
            this.speedX;

        this.y +=
            this.speedY;


        /*
           If the particle leaves
           the screen, create it again.
        */

        if (
            this.x < 0 ||
            this.x > width ||
            this.y < 0 ||
            this.y > height
        ) {

            this.reset();

        }

    }


    draw() {

        ctx.beginPath();


        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(
                85,
                230,
                193,
                ${this.opacity}
            )`;


        ctx.fill();

    }

}


/*
   Create the particle population.
*/

const particles = [];


for (
    let i = 0;
    i < 75;
    i++
) {

    particles.push(
        new Particle()
    );

}


/* ==========================================================
   3. STYLIZED MICROORGANISMS
   ========================================================== */

class Microorganism {

    constructor() {

        this.x =
            Math.random() * width;

        this.y =
            Math.random() * height;


        this.size =
            Math.random() * 16 + 8;


        this.speedX =
            (Math.random() - 0.5)
            * 0.10;

        this.speedY =
            (Math.random() - 0.5)
            * 0.10;


        this.rotation =
            Math.random()
            * Math.PI;


        this.rotationSpeed =
            (Math.random() - 0.5)
            * 0.0018;


        this.opacity =
            Math.random() * 0.07
            + 0.025;

    }


    update() {

        this.x +=
            this.speedX;

        this.y +=
            this.speedY;


        this.rotation +=
            this.rotationSpeed;


        /*
           Microorganisms reappear
           on the opposite side.
        */

        if (
            this.x < -60
        ) {

            this.x =
                width + 60;

        }


        if (
            this.x > width + 60
        ) {

            this.x =
                -60;

        }


        if (
            this.y < -60
        ) {

            this.y =
                height + 60;

        }


        if (
            this.y > height + 60
        ) {

            this.y =
                -60;

        }

    }


    draw() {

        ctx.save();


        ctx.translate(
            this.x,
            this.y
        );


        ctx.rotate(
            this.rotation
        );


        /*
           Bacterial cell body
        */

        ctx.beginPath();


        ctx.ellipse(
            0,
            0,
            this.size,
            this.size * 0.45,
            0,
            0,
            Math.PI * 2
        );


        ctx.strokeStyle =
            `rgba(
                85,
                230,
                193,
                ${this.opacity}
            )`;


        ctx.lineWidth =
            1.2;


        ctx.stroke();


        /*
           Small internal structures
        */

        ctx.beginPath();


        ctx.arc(
            -this.size * 0.25,
            0,
            1.5,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(
                85,
                230,
                193,
                ${this.opacity}
            )`;


        ctx.fill();


        ctx.beginPath();


        ctx.arc(
            this.size * 0.25,
            0,
            1.2,
            0,
            Math.PI * 2
        );


        ctx.fill();


        /*
           Flagella
        */

        for (
            let i = -2;
            i <= 2;
            i++
        ) {

            ctx.beginPath();


            ctx.moveTo(
                this.size,
                i * 2
            );


            ctx.quadraticCurveTo(
                this.size + 12,
                i * 5,
                this.size + 25,
                i * 2 + 5
            );


            ctx.strokeStyle =
                `rgba(
                    85,
                    230,
                    193,
                    ${this.opacity}
                )`;


            ctx.lineWidth =
                0.8;


            ctx.stroke();

        }


        ctx.restore();

    }

}


/*
   Create microorganisms.
*/

const microorganisms = [];


for (
    let i = 0;
    i < 14;
    i++
) {

    microorganisms.push(
        new Microorganism()
    );

}


/* ==========================================================
   4. DNA DOUBLE HELIX
   ========================================================== */

function drawDNA(time) {

    /*
       Position of the DNA molecule.
       Mainly displayed on the
       right side of the hero.
    */

    const centerX =
        width * 0.80;


    const startY =
        height * 0.12;


    const dnaHeight =
        height * 0.74;


    const amplitude =
        Math.min(
            42,
            width * 0.035
        );


    const spacing =
        12;


    /*
       Each iteration creates
       one level of the DNA helix.
    */

    for (
        let y = 0;
        y < dnaHeight;
        y += spacing
    ) {

        const angle =
            y * 0.045
            + time * 0.00055;


        const wave =
            Math.sin(angle);


        const x1 =
            centerX
            + wave * amplitude;


        const x2 =
            centerX
            - wave * amplitude;


        const currentY =
            startY + y;


        /*
           Depth effect.
        */

        const depth =
            (
                Math.cos(angle)
                + 1
            ) / 2;


        const opacity1 =
            0.10
            + depth * 0.28;


        const opacity2 =
            0.10
            + (1 - depth)
            * 0.25;


        /*
           Base-pair connection.
        */

        ctx.beginPath();


        ctx.moveTo(
            x1,
            currentY
        );


        ctx.lineTo(
            x2,
            currentY
        );


        ctx.strokeStyle =
            "rgba(255,255,255,0.055)";


        ctx.lineWidth =
            1;


        ctx.stroke();


        /*
           First DNA strand.
        */

        ctx.beginPath();


        ctx.arc(
            x1,
            currentY,
            2.4,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(
                85,
                230,
                193,
                ${opacity1}
            )`;


        ctx.fill();


        /*
           Second DNA strand.
        */

        ctx.beginPath();


        ctx.arc(
            x2,
            currentY,
            2.4,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(
                80,
                145,
                255,
                ${opacity2}
            )`;


        ctx.fill();

    }

}


/* ==========================================================
   5. CONNECTIONS BETWEEN PARTICLES
   ========================================================== */

function drawParticleConnections() {

    const maximumDistance =
        110;


    for (
        let i = 0;
        i < particles.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < particles.length;
            j++
        ) {

            const dx =
                particles[i].x
                - particles[j].x;


            const dy =
                particles[i].y
                - particles[j].y;


            const distance =
                Math.sqrt(
                    dx * dx
                    + dy * dy
                );


            if (
                distance
                < maximumDistance
            ) {

                const opacity =
                    (
                        1
                        - distance
                        / maximumDistance
                    )
                    * 0.045;


                ctx.beginPath();


                ctx.moveTo(
                    particles[i].x,
                    particles[i].y
                );


                ctx.lineTo(
                    particles[j].x,
                    particles[j].y
                );


                ctx.strokeStyle =
                    `rgba(
                        85,
                        230,
                        193,
                        ${opacity}
                    )`;


                ctx.lineWidth =
                    0.6;


                ctx.stroke();

            }

        }

    }

}


/* ==========================================================
   6. MAIN ANIMATION LOOP
   ========================================================== */

function animate(time) {

    /*
       Clear previous frame.
    */

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    /*
       DNA
    */

    drawDNA(time);


    /*
       Microorganisms
    */

    microorganisms.forEach(
        microorganism => {

            microorganism.update();

            microorganism.draw();

        }
    );


    /*
       Biological particles
    */

    particles.forEach(
        particle => {

            particle.update();

            particle.draw();

        }
    );


    /*
       Molecular-style network.
    */

    drawParticleConnections();


    /*
       Ask browser for next frame.
    */

    requestAnimationFrame(
        animate
    );

}


/* ==========================================================
   7. MOTION ACCESSIBILITY
   ========================================================== */

const reduceMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


if (
    !reduceMotion.matches
) {

    requestAnimationFrame(
        animate
    );

}


/* ==========================================================
   8. SCROLL REVEAL
   ========================================================== */

const sections =
    document.querySelectorAll(
        ".section"
    );


/*
   IntersectionObserver detects
   when a section enters the screen.
*/

const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add(
                                "visible"
                            );

                    }

                }
            );

        },

        {
            threshold: 0.12
        }

    );


sections.forEach(
    section => {

        observer.observe(
            section
        );

    }
);


/* ==========================================================
   9. NAVIGATION EFFECT
   ========================================================== */

const navbar =
    document.querySelector(
        ".navbar"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 40
        ) {

            navbar.style
                .background =
                "rgba(7,17,31,0.92)";

        }

        else {

            navbar.style
                .background =
                "rgba(7,17,31,0.72)";

        }

    }
);