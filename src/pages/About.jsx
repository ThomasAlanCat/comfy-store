const About = () => {
  return (
    <>
      <div className="flex flex-wrap gap-2 sm:gap-x-6 items-center justify-center">
        <h1 className="text-4xl font-bold leading-none tracking-tight sm:text-6xl ">
          Furniture
        </h1>
        <div className="stats bg-primary shadow">
          <div className="stat">
            <div className="stat-title text-primary-content text-4xl font-bold tracking-widest">
              masterpieces
            </div>
          </div>
        </div>
      </div>
      <p className="mt-6 text-lg leading-8 max-w-2xl mx-auto">
        Our team of experts has years of experience in the furniture industry
        and is ready to provide you with the guidance you need to make the
        perfect selection. Whether you’re looking for a classic piece or
        something unique and modern, we have the expertise to help you find the
        perfect fit. Thank you for considering our company for your furniture
        needs. We’re excited to work with you and help you transform your space
        into a beautiful and functional oasis.
      </p>
    </>
  );
};
export default About;
