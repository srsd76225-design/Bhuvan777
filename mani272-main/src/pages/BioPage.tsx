import { Layout } from "@/components/Layout";
import { Footer } from "@/components/Footer";
import { BioUpdater } from "@/components/BioUpdater";

const BioPage = () => {
  return (
    <Layout>
      <div className="flex flex-col min-h-[calc(100vh-4rem)] md:min-h-screen">
        <div className="flex-1">
          <BioUpdater />
        </div>
        <Footer />
      </div>
    </Layout>
  );
};

export default BioPage;
