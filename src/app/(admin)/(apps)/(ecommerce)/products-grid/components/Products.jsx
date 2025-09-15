import Image from 'next/image';
import Link from 'next/link';
import { Badge, Button, Card, CardBody, CardFooter, CardTitle, Col, Row } from 'react-bootstrap';
import { TbBasket } from 'react-icons/tb';

import { productsData } from '../data';

const Products = () => {
  return <Row className="row-cols-xxl-5 row-cols-lg-2 row-cols-sm-0 row-col-1 g-1">
      {productsData.map(product => <Col className="col" key={product.id}>
          <Card className="h-100 mb-1">
           
            <CardBody className="pb-0">
              <div className="p-2">
                <Image height={333} width={333} src={product.image} alt={product.alt} className="img-fluid" />
              </div>
              <CardTitle className="fs-sm lh-base mb-2">
                <Link href="" className="link-reset">
                  {product.title}
                </Link>
              </CardTitle>
              <div>
               
                
              </div>
            </CardBody>

            <CardFooter className="bg-transparent d-flex justify-content-between">
              <div className="d-flex justify-content-start align-items-center gap-2">
                <h5 className="text-success d-flex align-items-center gap-2 mb-0">
                  <span className="text-muted text-decoration-line-through">{product.originalPrice}</span> {product.discountedPrice}
                </h5>
              </div>
              <Button size="sm" variant="primary" className="btn-icon" href="#!">
                <TbBasket className="fs-lg" />
              </Button>
            </CardFooter>
          </Card>             
        </Col>)}
    </Row>;
};
export default Products;




