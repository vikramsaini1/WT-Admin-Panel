"use client"; // ✅ Required for hooks

import React, { useState } from "react";
import user4 from "@/assets/images/users/user-4.jpg";
import user5 from "@/assets/images/users/user-5.jpg";
import Image from "next/image";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Row,
  Form,
  Button,
} from "react-bootstrap";
import Link from "next/link";
import { TbArrowLeft, TbPencil, TbX } from "react-icons/tb";

const TicketDetails = () => {
  const [weight, setWeight] = useState(""); // ✅ state for pickup weight
  const [editing, setEditing] = useState(false);

  const handleSaveWeight = () => {
    alert(`Pickup laundry weight saved: ${weight} kg`);
    setEditing(false);
  };

  return (
    <Col xxl={8}>
      <Card>
        <CardHeader className="justify-content-between">
          <h5 className="mb-0">
            INVOICE SUP-2523 -{" "}
            <span className="text-muted">Washing Tons Laundry</span>
          </h5>
          <span className="badge badge-label text-bg-warning">Pending</span>
        </CardHeader>

        <CardBody>
          {/* Customer Info */}
          <Row className="mb-4">
            <Col md={4}>
              <h6 className="text-uppercase text-muted">Customer Name</h6>
              <div className="d-flex align-items-center gap-2">
                <Image
                  src={user5}
                  alt="Vikram Saini"
                  className="rounded-circle avatar-sm"
                />
                <span>Vikram Saini</span>
              </div>
            </Col>
          </Row>

          {/* Priority & Dates */}
          <Row className="mb-4">
            <Col md={4}>
              <h6 className="text-uppercase text-muted">Priority</h6>
              <span className="badge bg-danger">High</span>
            </Col>
            <Col md={4}>
              <h6 className="text-uppercase text-muted">Pickup Date</h6>
              <p className="mb-0">
                05 Aug, 2025 <small className="text-muted">1:20 PM</small>
              </p>
            </Col>
            <Col md={4}>
              <h6 className="text-uppercase text-muted">Deliver Date</h6>
              <p className="mb-0">09 Aug, 2025</p>
            </Col>
          </Row>

          {/* Address */}
          <div className="mb-4">
            <h6 className="text-uppercase text-muted">Address</h6>
            <p className="mb-0">
              Q.no. 334 Rajasthan Police Academy Shastri Nagar ,Jaipur
            </p>
          </div>

          {/* ✅ Pickup Weight Edit Section */}
          <div className="mb-4">
            <h6 className="text-uppercase text-muted">Pickup Laundry Weight</h6>
            {editing ? (
              <div className="d-flex gap-2">
                <Form.Control
                  type="number"
                  placeholder="Enter weight (kg)"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  style={{ maxWidth: "200px" }}
                />
                <Button variant="success" onClick={handleSaveWeight}>
                  Save
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <span>{weight ? `${weight} kg` : "Not updated"}</span>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => setEditing(true)}
                >
                  Edit
                </Button>
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="mb-4">
            <h6 className="text-uppercase text-muted">Tags</h6>
            <span className="badge text-bg-light me-1">Upload</span>
            <span className="badge text-bg-light me-1">Performance</span>
            <span className="badge text-bg-light">UI Bug</span>
          </div>

          {/* Timeline */}
          <div className="mb-4">
            <h6 className="text-uppercase text-muted mb-4">Activity:</h6>
            <div className="timeline">
              <div className="timeline-item d-flex align-items-stretch">
                <div className="timeline-time pe-3 text-muted">Just Now</div>
                <div className="timeline-dot bg-success"></div>
                <div className="timeline-content ps-3 pb-4">
                  <h6 className="mb-1 fs-sm">Order Request</h6>
                  <span className="text-primary fw-semibold">By Liam Brooks</span>
                </div>
              </div>

              <div className="timeline-item d-flex align-items-stretch">
                <div className="timeline-time pe-3 text-muted">
                  Today, 10:40 AM
                </div>
                <div className="timeline-dot bg-info"></div>
                <div className="timeline-content ps-3 pb-4">
                  <h6 className="mb-1 fs-sm">Order Pickup</h6>
                  <span className="text-primary fw-semibold">By Liam Brooks</span>
                </div>
              </div>

              <div className="timeline-item d-flex align-items-stretch">
                <div className="timeline-time pe-3 text-muted">
                  Today, 10:40 AM
                </div>
                <div className="timeline-dot bg-info"></div>
                <div className="timeline-content ps-3 pb-4">
                  <h6 className="mb-1 fs-sm">Order in processing</h6>
                  <span className="text-primary fw-semibold">By Liam Brooks</span>
                </div>
              </div>

              <div className="timeline-item d-flex align-items-stretch">
                <div className="timeline-time pe-3 text-muted">
                  Today, 10:40 AM
                </div>
                <div className="timeline-dot bg-info"></div>
                <div className="timeline-content ps-3 pb-4">
                  <h6 className="mb-1 fs-sm">Order Ready</h6>
                  <span className="text-primary fw-semibold">By Liam Brooks</span>
                </div>
              </div>

              <div className="timeline-item d-flex align-items-stretch">
                <div className="timeline-time pe-3 text-muted">
                  Yesterday, 4:15 PM
                </div>
                <div className="timeline-dot bg-warning"></div>
                <div className="timeline-content ps-3 pb-4">
                  <h6 className="mb-1 fs-sm">Dropping</h6>
                  <span className="text-primary fw-semibold">By Ava Sullivan</span>
                </div>
              </div>

              <div className="timeline-item d-flex align-items-stretch">
                <div className="timeline-time pe-3 text-muted">
                  02 Aug, 2025 - 3:00 PM
                </div>
                <div className="timeline-dot bg-danger"></div>
                <div className="timeline-content ps-3 pb-4">
                  <h6 className="mb-1 fs-sm">Delivered</h6>
                  <span className="text-primary fw-semibold">By Ava Sullivan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="d-flex gap-2 justify-content-center">
            <Link href="/ticket-create" className="btn btn-primary">
              <TbPencil className="me-1" />
              Edit Ticket
            </Link>
            <Link href="#" className="btn btn-danger">
              <TbX className="me-1" />
              Close Ticket
            </Link>
            <Link href="/tickets-list" className="btn btn-outline-secondary">
              <TbArrowLeft className="me-1" />
              Back to List
            </Link>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TicketDetails;
