import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import GP from "../../Assets/Projects/GP.png";
import shopHub from "../../Assets/Projects/shopHub.png";
import Wildoasis from "../../Assets/Projects/Wildoasis.png";
import worldwise from "../../Assets/Projects/worldwise.png";
import fastreatpizza from "../../Assets/Projects/fast-react-pizza.png";
import ecommerce from "../../Assets/Projects/ecommerce.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={GP}
              isBlog={false}
              title="Learnova"
              description="Graduation Project : full-stack smart school management system (Learnova) 
                           with role-based access for Admins, Teachers, Students,Parents, and Managers. Implemented authentication flows including onboarding, role 
                      selection, login, and password recovery. Built a responsive Android UI with 
                    splash screen and smooth navigation. Designed comprehensive system 
                   models: use case, sequence, class, state, activity, and data flow diagrams. 
                 Focused on real-world education needs, improving communication, 
                 attendance, and performance tracking."
              ghLink="https://github.com/mhmodfrmwi/School-System"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={shopHub}
              isBlog={false}
              title="shopHub"
              description="Developed a full-featured e-commerce web application using Next.js and 
                       Node.js.Implemented user and admin roles with secure authentication and 
                     authorization.Built core features including product management, shopping 
                 cart, coupons, and order handling.Integrated responsive UI, optimized 
                 performance, and ensured smooth user experience."
              ghLink="https://github.com/ahmedzakariahabib/shopHub"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Wildoasis}
              isBlog={false}
              title="the Wild Oasis"
              description="The Wild Oasis, a hotel management application designed for hotel 
                employees to efficiently manage cabins, bookings, and guests. This app 
             leverages Supabase for the backend and utilizes advanced React techniques 
          such as Higher-Order Components (HOCs) and React Query for state 
           management and data fetching."
              ghLink="https://github.com/ahmedzakariahabib/the-wild-oasis"
              demoLink="https://the-wild-oasishotel.netlify.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={worldwise}
              isBlog={false}
              title="worldWise"
              description="The WorldWise app is a travel tracker that allows users to mark visite and 
             wishlist locations on a map and you can identification your location. It 
             displays detailed country information, such as names and flags, fetched via 
          APIs. Users can perform CRUD operations to manage their travel 
          destinations."
              ghLink="https://github.com/ahmedzakariahabib/WorldWise"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={fastreatpizza}
              isBlog={false}
              title="Fast React Pizza"
              description=" The Fast React Pizza project is a simplified pizza ordering app for managing 
               orders efficiently. It allows users to add pizzas to an order, calculate the total 
              price, and update or remove items from the order list. The app includes 
            dynamic pricing based on toppings and Priority. It focuses on practicing state 
              management, React hooks and i used Tailwind CSS."
              ghLink="https://github.com/ahmedzakariahabib/Fast_React_Pizza"
              demoLink="https://fast-react-pizza-11u2-q35isko0f-ahmedzakariahabibs-projects.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={ecommerce}
              isBlog={false}
              title="E-commerce"
              description="E-commerce Web Application allows users to browse products, add items to 
              a cart, add items to favorite and view detailed product information, and 
                  manage their accounts.it is made by using HTML ,CSS,BOOTSTRAP, JS."
              ghLink="https://github.com/ahmedzakariahabib/E-commerce"
              demoLink="https://ahmedzakariahabib.github.io/E-commerce/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
