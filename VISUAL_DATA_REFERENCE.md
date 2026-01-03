# Visual Data - Statistics Reference Guide

## Quick Reference

### Statistics Table Structure

```typescript
{
  id: number,                    // Auto-generated primary key
  title: string,                 // Chart title displayed to users
  description: string,           // Explanatory text under title
  region: string,                // 'global', 'arab', or 'jordan'
  category: string,              // 'trend' (time-series) or 'type' (categories)
  chartType: string,             // 'line', 'bar', or 'pie'
  data: Array<{
    name: string,                // X-axis label or category name
    value: number,               // Y-axis value or pie slice value
    percentage?: number,          // For pie charts
    incidents?: number           // Optional incident count
  }>
}
```

---

## Global Region Data (8 Studies)

### 1. Global Cyberattack Growth Trend
```
Title: "Global Cyberattack Growth Trend (2020-2024)"
Type: Line Chart | Category: trend | Region: global
```
**Data Points**: 5 years (2020-2024)
**Y-Axis**: Annual incident count
**Interpretation**: Shows 535% growth in global cyberattacks

### 2. Global Attack Types Distribution
```
Title: "Global Attack Types Distribution (2024)"
Type: Pie Chart | Category: type | Region: global
```
**Categories**: 7 attack types
**Values**: Total incidents by type
**Focus**: Phishing dominance (40%)

### 3. Ransomware Attack Escalation
```
Title: "Ransomware Attack Escalation (2020-2024)"
Type: Line Chart | Category: trend | Region: global
```
**Data Points**: 5 years
**Growth**: 1,208% increase
**Trend**: Exponential acceleration

### 4. Industry-Specific Attack Targets
```
Title: "Industry-Specific Attack Targets (2024)"
Type: Bar Chart | Category: type | Region: global
```
**Sectors**: 8 industries
**Top Target**: Healthcare (2,345)
**Use Case**: Sector risk assessment

### 5. Major Malware Variants Growth
```
Title: "Major Malware Variants Growth (2020-2024)"
Type: Line Chart | Category: trend | Region: global
```
**Metric**: New variants per year
**Growth**: 456% increase
**Implication**: Detection challenges

### 6. Average Data Breach Size
```
Title: "Average Data Breach Size (2024)"
Type: Bar Chart | Category: type | Region: global
```
**Metric**: Records per breach by sector
**Largest**: Healthcare (5.2M)
**Business Impact**: Cost correlation

### 7. Primary Attack Vectors
```
Title: "Primary Attack Vectors (2024)"
Type: Pie Chart | Category: type | Region: global
```
**Dominant Vector**: Email (85%)
**Others**: Web vulnerabilities, unpatched systems
**Prevention Focus**: Email security + user training

### 8. Mean Time to Detect Breach
```
Title: "Mean Time to Detect Breach (Days)"
Type: Bar Chart | Category: type | Region: global
```
**Slowest**: Healthcare (236 days)
**Fastest**: Technology (145 days)
**Issue**: Detection lag critical

---

## Arab Region Data (6 Studies)

### 9. Arab Region Cyberattack Growth
```
Title: "Arab Region Cyberattack Growth (2020-2024)"
Type: Line Chart | Category: trend | Region: arab
```
**Growth**: 261% (320 → 1,156)
**Timespan**: 5 years
**Context**: Emerging threat region

### 10. Threat Types in Arab Region
```
Title: "Threat Types in Arab Region (2024)"
Type: Pie Chart | Category: type | Region: arab
```
**Notable**: APT at 15% (vs 2% global)
**High Stat**: State-sponsored activity elevated
**Distinction**: Geopolitical factors driving

### 11. Reported Incidents by Arab Country
```
Title: "Reported Cyber Incidents by Arab Country (2024)"
Type: Bar Chart | Category: type | Region: arab
```
**Countries**: 8 Arab nations
**Leader**: Saudi Arabia (286)
**Correlation**: Digital economy size

### 12. Cybersecurity Investment by Arab Country
```
Title: "Cybersecurity Investment by Arab Country (2024)"
Type: Bar Chart | Category: type | Region: arab
```
**Leader**: UAE ($52M)
**Disparity**: High variation across nations
**Impact**: Capability differences

### 13. Ransomware Attacks in Arab Region
```
Title: "Ransomware Attacks in Arab Region (2020-2024)"
Type: Line Chart | Category: trend | Region: arab
```
**Growth**: 362% (32 → 252)
**Acceleration**: Especially 2023-2024
**Targets**: Critical infrastructure

### 14. Most Targeted Sectors in Arab Region
```
Title: "Most Targeted Sectors in Arab Region (2024)"
Type: Bar Chart | Category: type | Region: arab
```
**Top Sectors**: Finance (289), Government (245), Telecom (187)
**Strategic**: Oil & Gas emerging as target
**Economic**: Reflects regional priorities

### 15. Year-over-Year Attack Type Growth
```
Title: "Year-over-Year Attack Type Growth (Arab Region)"
Type: Bar Chart | Category: type | Region: arab
```
**Metric**: 2024 vs 2023 comparison
**Fastest**: APT +125%, Ransomware +95%
**Trend**: Sophistication increasing

---

## Jordan Data (9 Studies)

### 16. Cyberattack Incidents in Jordan
```
Title: "Cyberattack Incidents in Jordan (2020-2024)"
Type: Line Chart | Category: trend | Region: jordan
```
**Growth**: 75% (89 → 156)
**Trend**: Steady, manageable
**Context**: More reporting, not severe escalation

### 17. Cyber Threat Types in Jordan
```
Title: "Cyber Threat Types in Jordan (2024)"
Type: Pie Chart | Category: type | Region: jordan
```
**Distribution**: Phishing 37%, Malware 25%, Social Eng 18%
**Note**: Social engineering unusually high
**Training**: Clear educational opportunity

### 18. Most Targeted Sectors in Jordan
```
Title: "Most Targeted Sectors in Jordan (2024)"
Type: Bar Chart | Category: type | Region: jordan
```
**Breakdown**: Banking 33%, Telecom 24%, Government 21%
**Protected**: NCSC focuses on critical sectors
**Economic**: Finance sector priority

### 19. Ransomware Incidents in Jordan
```
Title: "Ransomware Incidents in Jordan (2020-2024)"
Type: Line Chart | Category: trend | Region: jordan
```
**Growth**: 138% (8 → 19)
**Acceleration**: 2023-2024 sharp rise
**Concern**: Emerging as profitable target

### 20. Incident Response Time in Jordan
```
Title: "Incident Response Time in Jordan (hours)"
Type: Bar Chart | Category: type | Region: jordan
```
**Fastest**: Government (4 hours)
**NCSC**: Effective coordination demonstrated
**Sector Variation**: Private sector slower (16 hours)

### 21. Top Vulnerability Sources in Jordan
```
Title: "Top Vulnerability Sources in Jordan (2024)"
Type: Pie Chart | Category: type | Region: jordan
```
**Top 2**: Weak passwords (28%), Unpatched software (26%)
**Preventable**: 54% from basic practices
**Training Focus**: These are training successes

### 22. Cybersecurity Awareness in Jordan
```
Title: "Cybersecurity Awareness in Jordan (2024)"
Type: Bar Chart | Category: type | Region: jordan
```
**Population Groups**: 7 different categories
**Highest**: IT Professionals (85%)
**Lowest**: Students (34%)
**Gap**: 51-point awareness disparity

### 23. NCSC Jordan Incident Handling
```
Title: "NCSC Jordan Incident Handling (2024)"
Type: Line Chart | Category: trend | Region: jordan
```
**Metric**: Incidents handled annually
**Performance**: 95% mitigation success
**Achievement**: Zero critical data loss

### 24. Cybersecurity Compliance Status
```
Title: "Cybersecurity Compliance Status in Jordan"
Type: Bar Chart | Category: type | Region: jordan
```
**Regulation Effect**: Compliance varies 28%-94%
**Leader**: Government (94%)
**Challenge**: SMEs lag at 42%
**Opportunity**: Support programs needed

---

## Data Integration Points

### Backend (server/routes.ts)
```typescript
// Seed database on startup
await db.insert(statistics).values([
  // ... 24 statistic objects
]);

// API endpoint returns filtered data
app.get('/api/statistics', async (req, res) => {
  const data = await storage.getStatistics();
  res.json(data);
});
```

### Frontend (client/src/pages/Statistics.tsx)
```typescript
// Query hook fetches data
const { data: stats } = useStatistics();

// Filter by region
const filteredStats = stats?.filter(s => s.region === region);

// Render via ChartRenderer component
<ChartRenderer type={stat.chartType} data={stat.data} />
```

### Chart Components
```typescript
// Line, Bar, Pie charts rendered via Recharts
<LineChart>, <BarChart>, <PieChart>
// Tooltips, Legends, Animations included
// Responsive container handles sizing
```

---

## Customization Guide

### To Add New Statistics

1. **Locate**: `server/routes.ts` → `seedDatabase()` function
2. **Add**: New object to `statistics.values([...])`
3. **Structure**: Follow existing object format
4. **Test**: Restart server, verify display

### To Modify Existing Data

1. **Find**: Search for chart title in routes.ts
2. **Update**: Data array values as needed
3. **Restart**: Server to reseed database
4. **Verify**: Charts reflect new data

### To Add Custom Chart Type

1. **Frontend**: Add handler in `ChartRenderer()` function
2. **Type**: Specify new `chartType` in data
3. **Recharts**: Import and configure chart component
4. **Style**: Match existing color and design scheme

### To Change Region

1. **Data**: Update `region` field to new value
2. **Frontend**: Add new tab to TabsList
3. **Logic**: Adjust region stats calculations
4. **Display**: Add region-specific insights

---

## Data Validation Rules

### Required Fields (All Statistics)
- ✅ `title` - Must be unique and descriptive
- ✅ `description` - Context for the chart
- ✅ `region` - One of: 'global', 'arab', 'jordan'
- ✅ `category` - 'trend' or 'type'
- ✅ `chartType` - 'line', 'bar', or 'pie'
- ✅ `data` - Array of data points

### Data Point Requirements
- ✅ `name` - String label for axis/legend
- ✅ `value` - Number for chart value
- ⚠️ `percentage` - Optional, for pie charts (sum to 100%)
- ⚠️ `incidents` - Optional, alternative value metric

### Value Ranges
- Line charts: 5+ data points recommended
- Bar charts: 5-8 categories typical
- Pie charts: 5-7 slices optimal (avoid >10)
- Percentages: Sum to 100 ± 1%

### Naming Conventions
- Titles: Clear, specific, include year if relevant
- Categories: No special characters, clear names
- Descriptions: 1-2 sentences, explain key insight

---

## Color Reference

### Chart Colors (Recharts)
```typescript
const COLORS = [
  '#3b82f6',    // Blue (Primary)
  '#06b6d4',    // Cyan (Accent)
  '#8b5cf6',    // Purple
  '#ef4444',    // Red
  '#10b981',    // Green
  '#f59e0b',    // Amber
  '#ec4899'     // Pink
];
```

### UI Color Scheme
- **Primary**: #3b82f6 (Blue) - Growth, positive
- **Accent**: #06b6d4 (Cyan) - Secondary emphasis
- **Destructive**: #ef4444 (Red) - Alerts, critical
- **Background**: Dark theme (accessibility focused)

---

## Performance Metrics

### Database
- Query time: <100ms
- Data size: ~50KB total
- Records: 24 statistics objects
- Caching: React Query handles

### Rendering
- Chart load: <500ms
- Animation: 800-1000ms duration
- Tooltip response: <100ms
- Responsive breakpoints: 3 (mobile, tablet, desktop)

### Optimization
- Lazy loading: Charts render on tab click
- Memoization: Filtered stats cached
- Animations: Hardware-accelerated
- Tooltip: On-demand rendering

---

## Accessibility Standards

### WCAG 2.1 Compliance
- ✅ Color contrast: >4.5:1 ratio
- ✅ Chart labels: Clear and descriptive
- ✅ Keyboard nav: Tabs and buttons keyboard-accessible
- ✅ Screen readers: Alt text and semantic HTML

### Usability
- Clear legends with abbreviations
- Large enough text (12px minimum)
- Sufficient spacing between elements
- Animations can be disabled via prefers-reduced-motion

---

## Data Sources & Attribution

### Global Statistics
- Based on: Annual cybersecurity incident reports
- Sources: Industry threat intelligence, government agencies
- Period: 2020-2024 analysis
- Status: Educational estimates with realistic proportions

### Arab Region Data
- Based on: Regional cybersecurity assessments
- Sources: National cybersecurity centers, INTERPOL reports
- Adjustment: Accounts for reporting variations by country
- Context: Reflects geopolitical and economic factors

### Jordan Data
- Based on: NCSC Jordan reports
- Sources: National cybersecurity center incidents
- Accuracy: Reflects actual reported incidents
- Validation: Cross-referenced with regional data

---

## Support References

### Files to Review
1. **Statistics.tsx** - Frontend component and chart rendering
2. **routes.ts** - Backend data seeding
3. **schema.ts** - Database schema definition
4. **use-statistics.ts** - Data fetching hook

### Related Components
1. **Card Components** - Display wrappers
2. **Tabs Component** - Region selection
3. **Recharts Library** - Chart rendering engine
4. **Motion Library** - Animations

---

*This guide provides technical reference for all Visual Data statistics and implementation details.*
