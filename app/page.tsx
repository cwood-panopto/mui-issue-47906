"use client";

import * as React from "react";
import {
  Box,
  Grid,
  TextField,
  Typography,
  Card,
  CardContent,
  IconButton,
  Collapse,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  InputAdornment,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

interface Card {
  name: string;
  textField: string;
  select: string;
  selectC: number;
  dollarField?: number | null;
  selectA: number;
  selectB: number;
  multiline?: string;
}

export default function TestPage() {
  const [cards, setCards] = React.useState<Record<string, { card: Partial<Card>, expanded: boolean }>>({
    "0": { card: { name: "Test 1", textField: "abcd", select: "0", selectC: 1 }, expanded: true },
    "1": { card: { name: "Test 2", textField: "", select: "0", selectC: 1 }, expanded: false }
  });
  
  const toggleExpand = (key: string) => {
    setCards((e) => ({ ...e, [key]: { ...e[key], expanded: !e[key].expanded }}));
  };

  const updateCard = (key: string, patch: Partial<Card>) => {
    setCards((e) => ({ ...e, [key]: { ...e[key], card: { ...e[key].card, ...patch }}}));
  };

  return (
    <>
      <Box sx={{ width: '100%', pb: 10 }}>
        <Box sx={{
          columnCount: { xs: 1, md: 2, lg: 3, xl: 4},
          columnGap: { md: 3 }
        }}>
          {Object.entries(cards).map(([key, { card, expanded }]) => {
            return (
              <Box key={key}>
                <Card elevation={0} sx={{ mb: 0, borderRadius: 1.25 }}>
                  <CardContent sx={{ pt: { xs: 2, sm: 3 }, pl: { xs: 2, sm: 3 }, pr: { xs: 2, sm: 3 }, pb: 0 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" sx={{ color: 'text.primary' }}>{card.name}</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      </Box>
                    </Box>

                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField fullWidth label="Test Text Field" value={card.textField} onChange={(e) => updateCard(key, { textField: e.target.value })} />
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth>
                          <InputLabel>Test Select</InputLabel>
                          <Select
                            value={card.select}
                            label="Test Select"
                            onChange={(e) => updateCard(key, { select: e.target.value })}>
                            <MenuItem value="0">Option 1</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Dollar Field"
                          type="number"
                          slotProps={{
                            htmlInput: { min: 0, step: "0.01" },
                            input: { startAdornment: <InputAdornment position="start">$</InputAdornment> }
                          }}
                          value={card.dollarField ?? ''}
                          onChange={(e) => updateCard(key,
                            { dollarField: e.target.value === '' ? null : Number(e.target.value) })}
                        />
                      </Grid>

                      <Grid size={{ xs: 6, sm: 3 }}>
                        <FormControl fullWidth>
                          <InputLabel>Select A</InputLabel>
                          <Select
                            value={card.selectA}
                            label="Select A"
                            onChange={(e) => updateCard(key, { selectA: Number(e.target.value) })}
                          >
                            <MenuItem value={0}>1234</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
      
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <FormControl fullWidth>
                          <InputLabel>Select B</InputLabel>
                          <Select
                            value={card.selectB}
                            label="Select B"
                            onChange={(e) => updateCard(key, { selectB: Number(e.target.value) })}
                          >
                            <MenuItem value={1}>efgh</MenuItem>
                            <MenuItem value={0}>abcd</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                    </Grid>
                  </CardContent>

                  <Collapse in={!!expanded} timeout="auto" unmountOnExit>
                    
                    <Divider variant="middle" sx={{ pt: { xs: 2, sm: 3 } }} />

                    <CardContent sx={{ pt: { xs: 2, sm: 3 }, pl: { xs: 2, sm: 3 }, pr: { xs: 2, sm: 3 }, pb: 0, '&&': { paddingBottom: 0 } }}>
                      <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <FormControl fullWidth>
                            <InputLabel>Select C</InputLabel>
                            <Select
                              value={1}
                              label="Select C"
                              onChange={(e) => updateCard(key, { selectC: Number(e.target.value) })}
                            >
                              <MenuItem value={0}>Option A</MenuItem>
                              <MenuItem value={1}>Option B</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>

                        <Grid size={12}>
                          <TextField fullWidth label="Multi-line" multiline minRows={3} maxRows={10} value={card.multiline || ''} onChange={(e) => updateCard(key, { multiline: e.target.value })} />
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Collapse>

                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 0.5, pb: 0.5, pr: { xs: 2, sm: 2.5 } }}>
                    <IconButton size="small" onClick={() => toggleExpand(key)} aria-label={expanded ? 'Collapse fields' : 'Expand fields'} sx={{ color: 'text.secondary' }}>
                      {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </IconButton>
                  </Box>
                </Card>
              </Box>
            );
          })}
        </Box>
      </Box>
    </>
  );
}
