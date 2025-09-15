import PageBreadcrumb from '@/components/PageBreadcrumb';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import TicketDetails from './components/TicketDetails';

const Page = () => {
  return <>
            <Container fluid>
                <PageBreadcrumb title="Tickets Details" subtitle="Support" />
                <Row>
                    <TicketDetails />
                    
                </Row>
            </Container>
        
        </>;
};
export default Page;