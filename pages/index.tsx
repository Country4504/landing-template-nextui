import type {NextPage} from 'next';
import {Nav} from '../components/navbar/navbar';
import {Layout} from '../components/navbar/layout';
import {Hero} from '../components/hero';
import {Services} from '../components/services';
import {Solutions} from '../components/solutions';
import {Professional} from '../components/professional';
import {ServiceProcess} from '../components/service-process';
import {Business} from '../components/business';
import {Contact} from '../components/contact';
import {Trusted} from '../components/trusted';
import {Footer} from '../components/footer';
import {Box} from '../components/styles/box';

const Home: NextPage = () => {
   return (
      <Layout>
         <Nav />
         <Box as="main">
            <Hero />
            <Services />
            <Solutions />
            <Professional />
            <ServiceProcess />
            <Business />
            <Contact />
            <Trusted />
            <Footer />
         </Box>
      </Layout>
   );
};

export default Home;
