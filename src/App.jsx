
  import { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function IndustrialContractingPortal() {

  const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_b6hyxkm",
      "template_kh3l25o",
      form.current,
      "jNZQQZMZZjQIcbLvY"
    )
    .then(
      () => {
        alert("Enquiry sent successfully!");
        form.current.reset();
      },
      (error) => {
        console.log(error);
        alert("Failed to send enquiry.");
      }
    );
};
  const form = useRef();

  const galleryImages = [
    "/images/2.jpeg",
    "/images/gasholder1.jpeg",
    "/images/3.jpeg",
    "/images/4.jpeg",
    "/images/5.jpeg",
    "/images/6.jpeg",
    "/images/7.jpeg",
    "/images/8.jpeg",
    "/images/9.jpeg",
    "/images/10.jpeg",
    "/images/11.jpeg",
    "/images/12.jpeg",
  ];

  const projects = [
    {
      title: "Fabrication of Technological Structure",
      client: "VRINDA ENGINEERS",
      WorkOrder_Value: "₹3,79,20,109",
      quantity: "Heavy Structural Fabrication",
      location: "JSW Vijayanagar",
      description:
        "Fabrication of technological structure of 100,000 Cu M capacity LD gas holder.",
    },
    {
      title: "Erection of Technological Structure",
      client: "VRINDA ENGINEERS",
      WorkOrder_Value: "₹2,22,39,015",
      quantity: "Industrial Structure Erection",
      location: "JSW Vijayanagar",
      description:
        "Erection of technological structure of 100,000 Cu M capacity LD gas holder.",
    },
    {
      title: "Erection, Testing & Commissioning",
      client: "MICCO",
      WorkOrder_Value: "₹1,53,56,573",
      quantity: "50,000 Cu.M Gas Holder",
      location: "AMNS Hazira",
      description:
        "Erection, testing and commissioning of 50,000 Cu.M capacity CO gas holder.",
    },
    {
      title: "Conveyor Installation & Commissioning",
      client: "MICCO",
      WorkOrder_Value: "₹22,05,070",
      quantity: "15 Conveyors",
      location: "Industrial Site",
      description:
        "Installation, erection and commissioning of industrial conveyor systems.",
    },
  ];

  const services = [
    "Industrial Construction",
    "Structural Fabrication",
    "Piping & Erection",
    "Plant Maintenance",
    "Mechanical Work",
    "Equipment Installation",
    "Shutdown Support",
    "Safety & Gate Pass Assistance",
  ];


  return (

    
    <div className="min-h-screen bg-gray-100 text-gray-800">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Choudhary Construction & Industrial Services
            </h1>

            <p className="text-lg text-gray-200 mb-8">
              Trusted industrial contracting partner specializing in
              fabrication, erection, commissioning, maintenance and
              steel plant projects across India.
            </p>

            <div className="flex flex-wrap gap-4">

              <button
                onClick={() =>
                  document.getElementById('projects').scrollIntoView({
                    behavior: 'smooth',
                  })
                }
                className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-2xl font-semibold shadow-lg transition"
              >
                View Projects
              </button>

              <button
                onClick={() =>
                  document.getElementById('contact').scrollIntoView({
                    behavior: 'smooth',
                  })
                }
                className="border border-white hover:bg-white hover:text-slate-900 px-6 py-3 rounded-2xl font-semibold transition"
              >
                Contact Us
              </button>

            </div>
          </div>

<div>
  <img
  src="/images/gasholder1.jpeg"
  alt="Gas Holder Hazira"
  className="rounded-3xl shadow-2xl w-full h-[420px] object-cover"
/>
</div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">

          <div className="bg-gray-100 p-6 rounded-3xl text-center shadow-md">
            <h2 className="text-4xl font-bold text-orange-500">₹8+</h2>
            <p className="mt-2">Crore Work Executed</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-3xl text-center shadow-md">
            <h2 className="text-4xl font-bold text-orange-500">10+</h2>
            <p className="mt-2">Projects Completed</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-3xl text-center shadow-md">
            <h2 className="text-4xl font-bold text-orange-500">100+</h2>
            <p className="mt-2">Skilled Workforce</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-3xl text-center shadow-md">
            <h2 className="text-4xl font-bold text-orange-500">5+</h2>
            <p className="mt-2">Major Industrial Clients</p>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 bg-gray-100">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-6">
            About Us
          </h2>

          <p className="text-lg leading-8 text-gray-700">
            We specialize in industrial fabrication, erection,
            commissioning and maintenance services for steel plants,
            heavy industries and infrastructure projects. Our experience
            includes execution of gas holder projects, conveyor systems,
            structural works and shutdown maintenance.
          </p>

        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-10 text-center">
            Our Services
          </h2>

          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">

            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-3xl p-6 shadow-md hover:shadow-xl transition"
              >
                <h3 className="font-semibold text-lg">
                  {service}
                </h3>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="py-20 px-6 bg-gray-100"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold mb-12 text-center">
            Previous Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
              >

                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1400&auto=format&fit=crop"
                  alt={project.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">

                  <h3 className="text-2xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <div className="space-y-2 text-gray-700">

                    <p>
                      <strong>Client:</strong> {project.client}
                    </p>

                    <p>
                      <strong>Location:</strong> {project.location}
                    </p>

                    <p>
                      <strong>Work Order Value:</strong>{' '}
                      {project.WorkOrder_Value}
                    </p>

                    <p>
                      <strong>Scope:</strong> {project.quantity}
                    </p>

                  </div>

                  <p className="text-gray-600 mt-4 leading-7">
                    {project.description}
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CLIENTS */}
      {/* GALLERY */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12">
            Project Gallery
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl shadow-lg hover:scale-105 transition duration-300"
              >
                <img
                  src={image}
                  alt={`Project ${index + 1}`}
                  className="w-full h-72 object-cover"
                />
              </div>
            ))}

          </div>

        </div>
      </section>
      <section className="py-20 px-6 bg-slate-900 text-white">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-10">
            Trusted By
          </h2>

          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">

            {['L&T', 'SMS India', 'MICCO', 'SAIL'].map(
              (client, index) => (
                <div
                  key={index}
                  className="bg-white text-slate-900 rounded-3xl py-10 font-bold text-xl shadow-lg"
                >
                  {client}
                </div>
              )
            )}

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-20 px-6 bg-white"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

          <div>

            <h2 className="text-4xl font-bold mb-6">
              Contact & Enquiry
            </h2>

            <p className="text-gray-700 text-lg leading-8 mb-6">
              Contact us for industrial projects, fabrication,
              erection, maintenance support and manpower services.
            </p>

            <div className="space-y-4 text-lg">

              <p>
                <strong>Phone:</strong> +91 7979982738 || 9204515423
              </p>

              <p>
                <strong>Email:</strong> bokaro.choudhary@gmail.com
              </p>

              <p>
                <strong>Location:</strong> Bokaro,Jharkhand, India
              </p>

            </div>
          </div>

          <div className="bg-gray-100 p-8 rounded-3xl shadow-lg">

            <form
  ref={form}
  onSubmit={sendEmail}
  className="space-y-5"
>

           <input
  name="user_name"
  type="text"
  placeholder="Your Name"
                className="w-full p-4 rounded-2xl border border-gray-300"
              />

              <input
  name="user_email"
  type="email"
  placeholder="Email Address"
                className="w-full p-4 rounded-2xl border border-gray-300"
              />

              <input
  name="user_phone"
  type="text"
  placeholder="Phone Number"
                className="w-full p-4 rounded-2xl border border-gray-300"
              />

             <textarea
  name="message"
  rows="5"
                placeholder="Project Requirement / Message"
                className="w-full p-4 rounded-2xl border border-gray-300"
              ></textarea>

              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-2xl font-semibold w-full transition"
              >
                Submit Enquiry
              </button>

            </form>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-gray-300 py-8 text-center">
        <p>
          © 2026 Choudhary Construction & Industrial Services.
          All rights reserved.
        </p>
      </footer>

    </div>
  );
}
