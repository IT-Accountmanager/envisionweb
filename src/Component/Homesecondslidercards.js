import React, { useEffect, useRef } from 'react';

const Homesecondslidercards = () => {
    const animateRef = useRef([]);

    useEffect(() => {
        if ('IntersectionObserver' in window) {
            const trigger = (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const dataTarget = entry.target;
                        dataTarget.classList.add('visible');
                        observer.unobserve(dataTarget);
                    }
                });
            };

            const options = {
                root: null,
                threshold: 0.35,
            };

            const observer = new IntersectionObserver(trigger, options);

            animateRef.current.forEach((element) => {
                observer.observe(element);
            });

            return () => {
                // Cleanup the observer on component unmount
                animateRef.current.forEach((element) => {
                    observer.unobserve(element);
                });
            };
        }
    }, []);

    return (
        <div>
            <style>
                {`
          /* Styles from your original code */
         :root {
   --color-white-100: hsl(206, 5%, 98%);
   --color-white-200: hsl(206, 5%, 90%);
   --color-white-300: hsl(206, 5%, 80%);
   --color-white-400: hsl(206, 5%, 65%);
   --color-white-500: hsl(206, 5%, 50%);

   --color-black-100: hsl(213, 20%, 10%);
   --color-black-200: hsl(213, 23%, 8%);
   --color-black-300: hsl(214, 21%, 6%);
   --color-black-400: hsl(216, 22%, 4%);
   --color-black-500: hsl(220, 27%, 2%);
}

*,
*::before,
*::after {
   padding: 0;
   margin: 0;
   list-style: none;
   list-style-type: none;
   text-decoration: none;
   box-sizing: border-box;
   -webkit-font-smoothing: antialiased;
   -moz-osx-font-smoothing: grayscale;
   text-rendering: optimizeLegibility;
}

html {
   font-size: 100%;
   font-style: normal;
   font-display: fallback;
   scroll-behavior: smooth;
   height: -webkit-fill-available;
}

body {
   font-family: "Poppins", system-ui, ui-sans-serif, sans-serif;
   font-size: clamp(1rem, 2vw, 1.125rem);
   font-weight: 400;
   line-height: 1.5;
   color: var(--color-white-100);
   background-color: var(--color-black-300);
}

main,
section {
   overflow: hidden;
}

a,
button {
   cursor: pointer;
   user-select: none;
   white-space: nowrap;
   border: none;
   outline: none;
   color: inherit;
   background: none;
}

h1,
h2,
h3,
h4,
h5 {
   line-height: 1.15;
   text-wrap: balance;
   word-wrap: break-word;
}

p,
li {
   line-height: 1.5;
   text-wrap: pretty;
   word-wrap: break-word;
}

img,
svg,
picture,
video {
   font-style: italic;
   max-width: 100%;
   height: auto;
   object-fit: cover;
   shape-margin: 1rem;
   vertical-align: middle;
}

img,
svg {
   background-size: cover;
   background-repeat: no-repeat;
   image-rendering: -webkit-optimize-contrast;
   image-rendering: -moz-crisp-edges;
   image-rendering: crisp-edges;
}

.container {
   max-width: 75rem;
   height: auto;
   margin-inline: auto;
   padding-inline: 1rem;
}

.center {
   display: flex;
   align-items: center;
   justify-content: center;
   text-align: center;
}

.header,
.content {
   display: flex;
   flex-direction: column;
   row-gap: 1rem;
   align-items: center;
   justify-content: center;
   min-height: 100vh;
}

.header {
   &-title {
      font-family: inherit;
      font-size: 3rem;
      font-weight: 700;
      text-transform: capitalize;
   }
}

.content {
   position: relative;
   display: grid;

   &-left {
      justify-content: flex-start;
   }

   &-right {
      justify-content: flex-end;
   }

   &-image {
      display: block;
      max-width: 35rem;
      height: auto;
      object-fit: cover;
      filter: grayscale(100);
   }

   &-title {
      position: absolute;
      font-family: inherit;
      font-style: italic;
      font-size: 5rem;
      font-weight: 700;
      text-transform: capitalize;
   }

   &-left > &-title {
      left: 6rem;
      bottom: 9rem;
   }

   &-right > &-title {
      right: 6rem;
      bottom: 9rem;
   }
}

// Simple Animation Transforms
.animate {
   opacity: 0;
   transition: all 1.2s ease-out;

   &.fade-up {
      transform: translate3d(0, 200px, 0);
   }

   &.fade-down {
      transform: translate3d(0, -200px, 0);
   }

   &.fade-right {
      transform: translate3d(200px, 0, 0);
   }

   &.fade-left {
      transform: translate3d(-200px, 0, 0);
   }

   &.visible {
      opacity: 1;
      transform: translate3d(0, 0, 0);
   }
}

// Responsive Media Breakpoint
@media screen and (max-width: 900px) {
   .content {
      &-image {
         max-width: 30rem;
      }

      &-title {
         font-size: 4rem;
      }
   }
}

@media screen and (max-width: 600px) {
   .content {
      &-image {
         max-width: 100%;
      }

      &-title {
         font-size: 3.5rem;
      }

      &-left > &-title {
         left: initial;
      }

      &-right > &-title {
         right: initial;
      }
   }
}


          /* Responsive and other styles ... */
        `}
            </style>

            <header className="container">
                <div className="header center">
                    <h1 className="header-title">Simple Scroll Animation</h1>
                    <p className="text">Just keep scrolling | Re-run to restart the animation.</p>
                </div>
            </header>

            <main className="main">
                <section className="container">
                    <div
                        ref={(el) => animateRef.current.push(el)}
                        className="content content-left animate"
                     >
                        <img
                            src="https://cdn.pixabay.com/photo/2014/08/11/21/39/wall-416060_1280.jpg"
                            className="content-image"
                            alt="image"
                        />
                        <h2 className="content-title">The Interior Design.</h2>
                    </div>

                    <div
                        ref={(el) => animateRef.current.push(el)}
                        className="content content-right animate"
                     >
                        <img
                            src="https://cdn.pixabay.com/photo/2016/11/22/23/38/apartment-1851201_1280.jpg"
                            className="content-image"
                            alt="image"
                        />
                        <h2 className="content-title">The Interior Design.</h2>
                    </div>

                    <div
                        ref={(el) => animateRef.current.push(el)}
                        className="content content-left animate"
                     >
                        <img
                            src="https://cdn.pixabay.com/photo/2015/04/20/06/46/office-730681_1280.jpg"
                            className="content-image"
                            alt="image"
                        />
                        <h2 className="content-title">The Interior Design.</h2>
                    </div>

                    <div
                        ref={(el) => animateRef.current.push(el)}
                        className="content content-right animate"
                     >
                        <img
                            src="https://cdn.pixabay.com/photo/2015/06/29/08/19/leave-room-825316_1280.jpg"
                            className="content-image"
                            alt="image"
                        />
                        <h2 className="content-title">The Interior Design.</h2>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Homesecondslidercards;
