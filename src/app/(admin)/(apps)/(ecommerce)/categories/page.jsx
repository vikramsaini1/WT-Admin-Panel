import { Col, Container, Row } from 'react-bootstrap';

import PageBreadcrumb from '@/components/PageBreadcrumb';
const Page = () => {
  return <Container fluid>
      <PageBreadcrumb title="" subtitle="Ecommerce" />

      <Row className="row">
        <Col xs={12}>
       
        </Col>
      </Row>
    </Container>;
};
export default Page;