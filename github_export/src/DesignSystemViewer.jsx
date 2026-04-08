import React from 'react';
import { Typography, Badge, Callout } from './system/components/Text';
import { CodeBlock, TerminalMonitor } from './system/components/Code';
import { DataGrid, MetricCard } from './system/components/Data';
import { FlowChart, ArchitectureBlock } from './system/components/Diagrams';
import { LineChartBox, BarChartBox, AreaChartBox } from './system/components/Charts';
import { Slide, SlideHeader, SlideContent, Grid, Flex } from './system/components/Layout';
import { Database, Server, Component, Terminal, Activity } from 'lucide-react';

const mockChartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 800 },
  { name: 'Mar', value: 1200 },
  { name: 'Apr', value: 1000 },
  { name: 'May', value: 2400 },
  { name: 'Jun', value: 3600 },
];

export default function DesignSystemViewer() {
  return (
    <div style={{ padding: '100px 0', minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: '80px', alignItems: 'center', backgroundColor: '#ECECEC' }}>
      
      {/* 1. TEXT & CONTENT */}
      <Slide>
        <SlideHeader title="1. Text & Content System" badge="Props: variant, weight, color" />
        <SlideContent>
          <Grid>
            <Flex direction="column" gap="var(--sys-space-3)">
              <Typography variant="h3">Typography Variants</Typography>
              <Typography variant="h1">Heading 1</Typography>
              <Typography variant="h2">Heading 2</Typography>
              <Typography variant="h3">Heading 3</Typography>
              <Typography variant="body">Body - 데이터 파이프라인의 핵심은 일관성입니다.</Typography>
              <Typography variant="caption">Caption - 작은 주석이나 설명</Typography>
            </Flex>
            <Flex direction="column" gap="var(--sys-space-4)">
              <Typography variant="h3">Callout & Badges</Typography>
              <Flex gap="var(--sys-space-2)">
                <Badge variant="solid">Solid Badge</Badge>
                <Badge variant="outline">Outline Badge</Badge>
                <Badge variant="solid" colorType="neutral">Neutral Badge</Badge>
              </Flex>
              <Callout type="info" title="Information">Callout을 통해 사용자의 주의를 환기시킬 수 있습니다.</Callout>
              <Callout type="warning" title="Warning">데이터 삭제 시 복구가 불가능할 수 있습니다.</Callout>
              <Callout type="error" title="Error">파이프라인 실행 중 오류가 발생했습니다.</Callout>
            </Flex>
          </Grid>
        </SlideContent>
      </Slide>

      {/* 2. CODE & TERMINAL */}
      <Slide>
        <SlideHeader title="2. Code & Terminal (Data Engineering Core)" badge="Syntax Highlights" />
        <SlideContent>
          <Grid>
            <CodeBlock 
              language="python" 
              title="extract_data.py"
              code={`
import pandas as pd

def extract_from_db(query):
    # DB에서 데이터를 추출합니다.
    df = pd.read_sql(query, con=engine)
    return df
              `}
            />
            <TerminalMonitor 
              command="python extract_data.py"
              output={`[INFO] Connecting to Database...
[INFO] Executing Query: SELECT * FROM users
[OK] Extracted 1,500,000 rows.
[INFO] Saved to memory.`}
            />
          </Grid>
        </SlideContent>
      </Slide>

      {/* 3. DIAGRAMS & ARCHITECTURE */}
      <Slide>
        <SlideHeader title="3. Dynamic Flow & Architecture" subtitle="Props 기반으로 자동 렌더링되는 다이어그램 컴포넌트" />
        <SlideContent>
          <Flex direction="column" gap="var(--sys-space-6)" style={{ height: '100%', justifyContent: 'center' }}>
            <FlowChart 
              nodes={[
                { title: 'Source', icon: Database, desc: 'MySQL' },
                { title: 'Ingestion', icon: Activity, desc: 'Kafka', highlight: true },
                { title: 'Lake', icon: Server, desc: 'S3' }
              ]} 
              direction="horizontal" 
            />
            
            <Grid gap="var(--sys-space-4)">
              <ArchitectureBlock layerName="Data Warehouse Layer (Snowflake)" colorType="primary" components={[
                { name: 'Raw Data', icon: Component }, { name: 'Processed Data', icon: Component }
              ]} />
              <ArchitectureBlock layerName="BI & Reporting (Tableau)" components={[
                { name: 'Sales Dashboards', icon: Activity }
              ]} />
            </Grid>
          </Flex>
        </SlideContent>
      </Slide>

      {/* 4. DATA VISUALIZATION (CHARTS) */}
      <Slide>
        <SlideHeader title="4. Data Visualization Charts" badge="Recharts 연동" />
        <SlideContent>
          <Grid cols={3}>
            <LineChartBox 
              title="시간별 트래픽 인입량 (Line)" 
              data={mockChartData} 
              height={300} 
            />
            <BarChartBox 
              title="분기별 클라우드 비용 (Bar)" 
              data={mockChartData} 
              height={300} 
            />
            <AreaChartBox 
              title="데이터 레이크 누적 용량 (Area)" 
              data={mockChartData} 
              height={300} 
            />
          </Grid>
        </SlideContent>
      </Slide>

      {/* 5. DATA GRID & METRICS */}
      <Slide>
        <SlideHeader title="5. Advanced Data Grid & Metrics" badge="Tabular Data" />
        <SlideContent>
          <Grid>
            <Flex direction="column" gap="var(--sys-space-3)">
              <Typography variant="h3">DataGrid (Highlight Support)</Typography>
              <DataGrid 
                highlightedRowIndex={1}
                columns={[
                  { header: 'System', accessor: 'sys' },
                  { header: 'Type', accessor: 'type' },
                  { header: 'Latency', accessor: 'lat' }
                ]}
                data={[
                  { sys: 'Hadoop', type: 'Batch', lat: 'Hours' },
                  { sys: 'Kafka', type: 'Streaming', lat: 'Milliseconds' },
                  { sys: 'S3', type: 'Storage', lat: 'Seconds' }
                ]}
              />
            </Flex>
            <Flex direction="column" gap="var(--sys-space-3)">
              <Typography variant="h3">Metric Cards</Typography>
              <Grid cols={2} gap="var(--sys-space-2)">
                <MetricCard title="Total Data Transferred" value="1.2 PB" trend="up" trendValue="+15%" />
                <MetricCard title="Failed Pipelines" value="3" trend="down" trendValue="-2" />
              </Grid>
            </Flex>
          </Grid>
        </SlideContent>
      </Slide>

    </div>
  );
}
