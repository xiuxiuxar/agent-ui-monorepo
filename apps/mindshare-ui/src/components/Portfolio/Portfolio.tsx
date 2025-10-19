import { Card, Col, Flex, Row, Skeleton, Typography } from 'antd';
import { useMemo } from 'react';

import { usePortfolio } from '../../hooks/usePortfolio';
import { CardTitle } from '../../ui/CardTitle';

const { Title, Text } = Typography;

const PortfolioValue = () => {
  const { data, isLoading } = usePortfolio();

  const portfolioValue = useMemo(
    () =>
      new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 2,
        minimumFractionDigits: 2,
      }).format(data?.current_portfolio_value ?? 0),
    [data],
  );

  if (isLoading) {
    return <Skeleton.Input style={{ minHeight: 38 }} />;
  }

  return (
    <Flex gap={2} align="flex-end">
      <Text type="secondary" style={{ paddingBottom: 4, fontSize: '16px' }}>
        $
      </Text>
      <Title level={2} className="m-0">
        {portfolioValue}
      </Title>
    </Flex>
  );
};

const OpenPositions = () => {
  const { data, isLoading } = usePortfolio();

  if (isLoading) {
    return <Skeleton.Input style={{ minHeight: 38 }} />;
  }

  return (
    <Title level={2} className="m-0">
      {data?.num_open_positions ?? 0}
    </Title>
  );
};

const UnrealizedPnL = () => {
  const { data, isLoading } = usePortfolio();

  const pnl = data?.total_unrealized_pnl ?? 0;
  const isPositive = pnl >= 0;

  const formattedPnL = useMemo(
    () =>
      new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 2,
        minimumFractionDigits: 2,
      }).format(Math.abs(pnl)),
    [pnl],
  );

  if (isLoading) {
    return <Skeleton.Input style={{ minHeight: 38 }} />;
  }

  return (
    <Flex gap={2} align="flex-end">
      <Title level={2} className="m-0" style={{ color: isPositive ? '#52c41a' : '#ff4d4f' }}>
        {isPositive ? '+' : '-'}${formattedPnL}
      </Title>
    </Flex>
  );
};

export const Portfolio = () => {
  return (
    <Card className="card-gradient">
      <Row gutter={[24, 24]}>
        <Col md={8} xs={24}>
          <Flex vertical gap={8}>
            <CardTitle text="Portfolio Value" />
            <PortfolioValue />
          </Flex>
        </Col>

        <Col md={8} xs={24}>
          <Flex vertical gap={8}>
            <CardTitle text="Open Positions" />
            <OpenPositions />
          </Flex>
        </Col>

        <Col md={8} xs={24}>
          <Flex vertical gap={8}>
            <CardTitle text="Unrealized PnL" />
            <UnrealizedPnL />
          </Flex>
        </Col>
      </Row>
    </Card>
  );
};
