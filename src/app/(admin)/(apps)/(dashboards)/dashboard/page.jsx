import { Col, Container, Row } from 'react-bootstrap';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import StatCard from '@/app/(admin)/(apps)/(dashboards)/dashboard/components/StatCard';
import { statCards } from '@/app/(admin)/(apps)/(dashboards)/dashboard/data';
import Page from '@/app/(admin)/(apps)/(support-center)/tickets-list/page';


export const metadata = {
  title: 'Dashboard'
};
const Page2 = () => {
  return <Container fluid>
      <Page/>
    </Container>;
};
export default Page2;