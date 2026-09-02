import 'swagger-ui-react/swagger-ui.css';
import React, {lazy, Suspense, useState} from 'react';
import {Container, Nav, Row} from "react-bootstrap";

const SwaggerUI = lazy(() => import('swagger-ui-react'));

const ApiDocPage: React.FC = () => {
    const [api, setApi] = useState<'meta' | 'postgrest'>('meta');

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Container>
                <Row>
                    <h1>API Documentation</h1>
                    <p>Pick one of available API endpoints</p>
                    <Nav variant="tabs" className="mb-3">
                        <Nav.Item>
                            <Nav.Link
                                active={api === 'meta'}
                                onClick={() => setApi('meta')}
                            >
                                Metadata API
                            </Nav.Link>
                        </Nav.Item>

                        <Nav.Item>
                            <Nav.Link
                                active={api === 'postgrest'}
                                onClick={() => setApi('postgrest')}
                            >
                                PostgREST API
                            </Nav.Link>
                        </Nav.Item>
                    </Nav>
                </Row>
                <Row>
                    <SwaggerUI
                        key={api}
                        url={
                            api === 'meta'
                                ? 'https://herbarium.biodiversity.cz/api/public/v1/openapi/meta'
                                : 'https://rest.biodiversity.cz/herbarium/'
                        }
                    />

                </Row>
            </Container>

        </Suspense>
    );
};

export default ApiDocPage;