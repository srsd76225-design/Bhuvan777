import { Layout } from "@/components/Layout";
import { LikeSender } from "@/components/LikeSender";
import { Footer } from "@/components/Footer";

const LikesPage = () => {
  return (
    <Layout>
      <div className="flex flex-col min-h-[calc(100vh-4rem)] md:min-h-screen">
        <div className="flex-1">
          <LikeSender />
        </div>
        <Footer />
      </div>
    </Layout>
  );
};

export default LikesPage;
