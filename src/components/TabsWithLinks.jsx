import React, { useState } from "react";
import {
  Tabs,
  Tab,
  ListGroup,
  Container,
  Row,
  Col,
  Card,
} from "react-bootstrap";

const tabData = [
  {
    label: "What's New",
    items: [
      { name: "Gadarpur", link: "https://example.com/gadarpur" },
      { name: "Gadarpur Update", link: "https://example.com/gadarpur-2" },
      { name: "Roorkee Phase 1", link: "https://example.com/roorkee-1" },
      { name: "Roorkee Phase 2", link: "https://example.com/roorkee-2" },
      { name: "Roorkee Phase 3", link: "https://example.com/roorkee-3" },
      { name: "Bageshwar", link: "https://example.com/bageshwar" },
    ],
  },
  {
    label: "Forms",
    items: [
      { name: "Form A", link: "https://example.com/form-a" },
      { name: "Form B", link: "https://example.com/form-b" },
    ],
  },
  {
    label: "Notification",
    items: [
      { name: "New Notice", link: "https://example.com/notice" },
      { name: "Public Alert", link: "https://example.com/alert" },
    ],
  },
  {
    label: "Tenders",
    items: [
      { name: "Tender 1", link: "https://example.com/tender1" },
      { name: "Tender 2", link: "https://example.com/tender2" },
    ],
  },
  {
    label: "Vacancy",
    items: [
      { name: "Junior Clerk", link: "https://example.com/clerk" },
      { name: "Supervisor", link: "https://example.com/supervisor" },
    ],
  },
];

function TabsWithLinks() {
  const [key, setKey] = useState("0");

  return (
    <Container className="">
      <Row>
        <Col>
          <Tabs
            id="custom-tabs"
            activeKey={key}
            onSelect={(k) => setKey(k)}
            className="mb-0"
          >
            {tabData.map((tab, index) => (
              <Tab
                eventKey={index.toString()}
                title={tab.label}
                key={index}
                tabClassName="custom-tab"
              />
            ))}
          </Tabs>

          <Card className="rounded-0 border-top-0 border">
            <Card.Body>
              <ListGroup variant="flush">
                {tabData[parseInt(key)].items.map((item, index) => (
                  <ListGroup.Item
                    key={index}
                    action
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-0 d-flex align-items-center"
                    style={{
                      fontWeight: "500",
                      fontSize: "1rem",
                      cursor: "pointer",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1.3rem",
                        color: "black",
                        marginRight: "10px",
                        lineHeight: "1",
                      }}
                    >
                      •
                    </span>
                    {item.name}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default TabsWithLinks;
