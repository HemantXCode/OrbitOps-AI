import { NextResponse } from 'next/server';

// NVIDIA NIM Endpoint
const NVIDIA_NIM_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';
const DEFAULT_MODEL = 'meta/llama-3.1-70b-instruct';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, data, apiKey: clientApiKey } = body;

    // Use API key provided by client, or fallback to server env
    const apiKey = clientApiKey || process.env.NVIDIA_NIM_API_KEY;

    // If no API key, or it's a dummy placeholder, execute intelligent simulation
    if (!apiKey || apiKey === 'mock' || apiKey === 'undefined' || apiKey.trim() === '') {
      return NextResponse.json(runSimulation(type, data));
    }

    // Prepare NVIDIA NIM LLM Payload
    const promptConfig = getPromptConfig(type, data);
    
    try {
      const response = await fetch(NVIDIA_NIM_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: DEFAULT_MODEL,
          messages: [
            { role: 'system', content: promptConfig.system },
            { role: 'user', content: promptConfig.user }
          ],
          temperature: 0.2,
          max_tokens: 1024,
          response_format: { type: 'json_object' }
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.warn('NVIDIA NIM API error response, falling back to simulator:', errorText);
        return NextResponse.json({
          ...runSimulation(type, data),
          _apiError: `API responded with status ${response.status}: ${errorText.substring(0, 100)}...`
        });
      }

      const resData = await response.json();
      const text = resData.choices?.[0]?.message?.content || '{}';
      
      // Parse the JSON returned by NIM
      let parsedResult;
      try {
        parsedResult = JSON.parse(text);
      } catch (err) {
        console.warn('Failed to parse NIM output as JSON, falling back to simulated output.', text);
        return NextResponse.json({
          ...runSimulation(type, data),
          _rawNIMOutput: text
        });
      }

      return NextResponse.json({
        success: true,
        simulated: false,
        model: DEFAULT_MODEL,
        result: parsedResult
      });

    } catch (apiErr: any) {
      console.warn('NVIDIA NIM connection failed, using simulator:', apiErr);
      return NextResponse.json({
        ...runSimulation(type, data),
        _connectionError: apiErr.message || 'Connection failed'
      });
    }

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------
// Prompt Configurations for NVIDIA NIM
// ----------------------------------------------------
function getPromptConfig(type: string, data: any): { system: string; user: string } {
  switch (type) {
    case 'workforce_optimizer':
      return {
        system: 'You are an advanced workforce schedule optimizer. Return ONLY a JSON object containing optimized assignments, shift balance suggestions, and shift-load metrics. No conversational filler.',
        user: `Optimize scheduling for these employees: ${JSON.stringify(data.employees)}. Current workload and skills: ${JSON.stringify(data.appointments)}. Provide output structure: { assignments: [{ employeeId, recommendedShift, reason }], balanceScore: number, suggestions: string[] }`
      };
    case 'no_show_predict':
      return {
        system: 'You are a predictive analytics engine. Calculate no-show risk probability for the booking based on customer history and patterns. Return ONLY JSON.',
        user: `Customer: ${JSON.stringify(data.customer)}. Booking details: ${JSON.stringify(data.booking)}. History: ${JSON.stringify(data.history)}. Provide output structure: { probability: number, riskLevel: "low"|"medium"|"high", insights: string[], recommendations: string[] }`
      };
    case 'demand_forecast':
      return {
        system: 'You are a forecasting model. Project demand peaks and staffing recommendations based on historical bookings. Return ONLY JSON.',
        user: `Historical booking summaries: ${JSON.stringify(data.history)}. Forecast for next week. Provide output structure: { peakDays: string[], busyHours: string[], recommendedStaffingLevel: number, recommendations: string[] }`
      };
    case 'capacity_opt':
      return {
        system: 'You are a capacity optimization engine. Find bottlenecks and underutilized slots. Return ONLY JSON.',
        user: `Appointments: ${JSON.stringify(data.appointments)}. Resources: ${JSON.stringify(data.resources)}. Provide output structure: { resourceUtilizationScore: number, bottleneckResources: string[], underutilizedSlots: string[], optimizationTips: string[] }`
      };
    case 'chat_agent':
      return {
        system: 'You are a conversational scheduling assistant. Convert natural language commands into scheduling actions. Return ONLY a JSON object with: { action: "book"|"reschedule"|"cancel"|"view"|"query", parameters: { serviceType, employeeName, startTime, date, customerName, notes }, responseMessage: string }.',
        user: `User command: "${data.prompt}". Current context time: ${new Date().toISOString()}.`
      };
    case 'copilot':
    default:
      return {
        system: 'You are the AI Operations Copilot for OrbitOps AI. Answer the admin business questions using scheduling data. Return ONLY JSON with: { answer: string, charts: { name: string, value: number }[], actionableInsights: string[] }',
        user: `Question: "${data.prompt}". Context dashboard summary: ${JSON.stringify(data.dashboardContext)}.`
      };
  }
}

// ----------------------------------------------------
// Local Simulation Fallback Engine (Runs out of the box)
// ----------------------------------------------------
function runSimulation(type: string, data: any) {
  const simulatedResponse: { success: boolean; simulated: boolean; model: string; result: any } = {
    success: true,
    simulated: true,
    model: `${DEFAULT_MODEL} (Simulated)`,
    result: null
  };

  switch (type) {
    case 'workforce_optimizer':
      simulatedResponse.result = {
        assignments: [
          { employeeId: 'emp-1', recommendedShift: 'Monday Morning (09:00 - 13:00)', reason: 'Strong pediatric credentials match clinical reservation.' },
          { employeeId: 'emp-2', recommendedShift: 'Tuesday Afternoon (13:00 - 17:00)', reason: 'Low workload balance compared to week peak.' },
          { employeeId: 'emp-3', recommendedShift: 'Wednesday Evening (15:00 - 19:00)', reason: 'Preferred slot alignment and high rating for Balayage cuts.' },
          { employeeId: 'emp-4', recommendedShift: 'Thursday Afternoon (15:00 - 18:00)', reason: 'Matches high demand hours for AP physics reviews.' }
        ],
        balanceScore: 88,
        suggestions: [
          'Shift Elena to Thursday morning to buffer logistics queue.',
          'Schedule Marcus for logistics check during Tesla charging window.'
        ]
      };
      break;

    case 'no_show_predict': {
      const email = data.booking?.customerEmail || '';
      const isNew = email.includes('gmail') || email.includes('yahoo');
      const isLate = data.booking?.startTime ? new Date(data.booking.startTime).getHours() >= 17 : false;

      let prob = 0.08;
      let riskLevel: 'low' | 'medium' | 'high' = 'low';
      const insights = ['Regular attendee background verified.'];

      if (isNew) {
        prob += 0.32;
        insights.push('First time guest email check indicates higher baseline drop rate.');
      }
      if (isLate) {
        prob += 0.20;
        insights.push('Evening hours have lower attendance commitment.');
      }
      if (data.booking?.price > 180) {
        prob += 0.15;
        insights.push('High pricing tier increases booking friction.');
      }

      if (prob > 0.55) {
        riskLevel = 'high';
      } else if (prob > 0.25) {
        riskLevel = 'medium';
      }

      const recs = [];
      if (riskLevel === 'high') {
        recs.push('Require credit card deposit confirmation.');
        recs.push('Deploy SMS/WhatsApp automated ping 2 hours prior.');
      } else if (riskLevel === 'medium') {
        recs.push('Send interactive confirmation email button.');
      } else {
        recs.push('Standard calendar reminder email.');
      }

      simulatedResponse.result = {
        probability: parseFloat((prob * 100).toFixed(0)),
        riskLevel,
        insights,
        recommendations: recs
      };
      break;
    }

    case 'demand_forecast':
      simulatedResponse.result = {
        peakDays: ['Wednesday', 'Friday'],
        busyHours: ['10:00 - 12:00', '15:00 - 17:00'],
        recommendedStaffingLevel: 4,
        recommendations: [
          'Add a support resource on Wednesday afternoons to handle clinic check-ins.',
          'Offer mid-day discounts on Tuesdays to smooth out weekly traffic.'
        ]
      };
      break;

    case 'capacity_opt':
      simulatedResponse.result = {
        resourceUtilizationScore: 68,
        bottleneckResources: ['Clinical Room 101', 'Stylist Chair 03 (Starlight)'],
        underutilizedSlots: ['Mondays after 16:00', 'Thursdays 09:00 - 11:00'],
        optimizationTips: [
          'Enable double-booking for Virtual Physics labs to maximize digital resources.',
          'Initiate maintenance on Tesla fleet during early morning Monday shifts.'
        ]
      };
      break;

    case 'chat_agent': {
      const prompt = (data.prompt || '').toLowerCase();
      let action: 'book' | 'reschedule' | 'cancel' | 'view' | 'query' = 'query';
      let serviceType = 'General Consultation';
      let employeeName = 'Dr. Sarah Jenkins';
      let startTime = new Date(Date.now() + 86400000).toISOString(); // Default tomorrow
      let notes = 'Requested via OrbitOps Conversational AI Agent.';

      // Basic NLP parser simulation
      if (prompt.includes('book') || prompt.includes('schedule') || prompt.includes('reserve')) {
        action = 'book';
        if (prompt.includes('hair') || prompt.includes('salon') || prompt.includes('cut') || prompt.includes('elena')) {
          serviceType = 'Premium Haircut & Styling';
          employeeName = 'Elena Rostova';
        } else if (prompt.includes('physics') || prompt.includes('tutor') || prompt.includes('david') || prompt.includes('chen')) {
          serviceType = 'AP Physics Review Session';
          employeeName = 'Prof. David Chen';
        } else if (prompt.includes('car') || prompt.includes('tesla') || prompt.includes('rental') || prompt.includes('fleet')) {
          serviceType = 'Autonomous Fleet Route Audit';
          employeeName = 'Marcus Vance';
        }
      } else if (prompt.includes('cancel') || prompt.includes('remove') || prompt.includes('delete')) {
        action = 'cancel';
      } else if (prompt.includes('reschedule') || prompt.includes('change') || prompt.includes('move')) {
        action = 'reschedule';
      } else if (prompt.includes('show') || prompt.includes('list') || prompt.includes('view') || prompt.includes('booking')) {
        action = 'view';
      }

      // Parse day
      let dayText = 'Tomorrow';
      if (prompt.includes('friday')) {
        startTime = getNextDayOfWeek(5, 14).toISOString(); // Friday 2 PM
        dayText = 'this Friday';
      } else if (prompt.includes('monday')) {
        startTime = getNextDayOfWeek(1, 10).toISOString(); // Monday 10 AM
        dayText = 'next Monday';
      } else if (prompt.includes('saturday')) {
        startTime = getNextDayOfWeek(6, 11).toISOString();
        dayText = 'this Saturday';
      }

      // Parse time
      let timeText = ' afternoon';
      if (prompt.includes('4 pm') || prompt.includes('16:00')) {
        const d = new Date(startTime);
        d.setHours(16, 0, 0, 0);
        startTime = d.toISOString();
        timeText = ' at 4:00 PM';
      } else if (prompt.includes('5 pm') || prompt.includes('17:00')) {
        const d = new Date(startTime);
        d.setHours(17, 0, 0, 0);
        startTime = d.toISOString();
        timeText = ' at 5:00 PM';
      } else if (prompt.includes('9 am') || prompt.includes('09:00')) {
        const d = new Date(startTime);
        d.setHours(9, 0, 0, 0);
        startTime = d.toISOString();
        timeText = ' at 9:00 AM';
      }

      let responseMessage = '';
      if (action === 'book') {
        responseMessage = `Parsed Intent: Book appointment. I can schedule a **${serviceType}** with **${employeeName}** for **${dayText}${timeText}**. Would you like to confirm this?`;
      } else if (action === 'cancel') {
        responseMessage = 'Parsed Intent: Cancel appointment. Please select which booking you would like to cancel from your dashboard below.';
      } else if (action === 'reschedule') {
        responseMessage = 'Parsed Intent: Reschedule appointment. Click "Modify" on your appointment listing to select a new date/time.';
      } else if (action === 'view') {
        responseMessage = 'Parsed Intent: View bookings. Loading your personalized appointment history below...';
      } else {
        responseMessage = `I found that **${employeeName}** is available ${dayText} for scheduling. Let me know if you would like me to book it for you!`;
      }

      simulatedResponse.result = {
        action,
        parameters: {
          serviceType,
          employeeName,
          startTime,
          notes
        },
        responseMessage
      };
      break;
    }

    case 'copilot':
    default: {
      const prompt = (data.prompt || '').toLowerCase();
      let answer = '';
      let charts = [];
      let actionableInsights = [];

      if (prompt.includes('low') || prompt.includes('booking') || prompt.includes('revenue')) {
        answer = 'Bookings are showing a brief 8% dip today compared to last week. Our analytics show this is primarily driven by a temporary seasonal slowdown in the Personal Care (Salon) sector on Tuesdays.';
        charts = [
          { name: 'Healthcare', value: 88 },
          { name: 'Salons & Care', value: 42 },
          { name: 'Education', value: 92 },
          { name: 'Logistics', value: 75 }
        ];
        actionableInsights = [
          'Deploy a flash 15% discount for Tuesday salon bookings to fill gap slots.',
          'Redistribute Elena Rostova availability to Wednesday night peaks.'
        ];
      } else if (prompt.includes('overload') || prompt.includes('employee') || prompt.includes('workload')) {
        answer = 'Marcus Vance (Logistics) is currently operating at 82% workload, which borders our stress threshold. Conversely, Prof. David Chen is at 35% utilization.';
        charts = [
          { name: 'Dr. Sarah Jenkins', value: 68 },
          { name: 'Marcus Vance', value: 82 },
          { name: 'Elena Rostova', value: 45 },
          { name: 'Prof. David Chen', value: 35 }
        ];
        actionableInsights = [
          'De-escalate Marcus shift durations on Thursdays by 1 hour.',
          'Open extra tutoring slots for David Chen via a physics promotion campaign.'
        ];
      } else if (prompt.includes('improve') || prompt.includes('utilization') || prompt.includes('capacity')) {
        answer = 'Overall workforce utilization sits at 78% (Healthy), while resources are at 66%. Clinical room scheduling can be improved by matching physician shift availability closely with historic patient check-in times.';
        charts = [
          { name: 'Workforce Util', value: 78 },
          { name: 'Resource Util', value: 66 },
          { name: 'Ideal Target', value: 85 }
        ];
        actionableInsights = [
          'Consolidate clinical bookings in Room 101 before opening Room 102 to reduce overhead.',
          'Shift Tesla charging schedules to 01:00 - 05:00 AM off-peak hours.'
        ];
      } else {
        answer = 'Dashboard parameters are verified. Currently, we forecast robust demand (94% confidence) for mid-week clinic appointments, with low no-show indicators overall.';
        charts = [
          { name: 'No-Show Rate', value: 9 },
          { name: 'Capacity score', value: 84 },
          { name: 'Utilization', value: 78 }
        ];
        actionableInsights = [
          'Send text confirmation updates to pending clients scheduled for tomorrow.',
          'Optimize room capacity allocations by grouping consecutive client services.'
        ];
      }

      simulatedResponse.result = {
        answer,
        charts,
        actionableInsights
      };
      break;
    }
  }

  return simulatedResponse;
}

// Helper to calculate upcoming day dates
function getNextDayOfWeek(dayOfWeek: number, hours: number) {
  const resultDate = new Date();
  resultDate.setDate(resultDate.getDate() + (7 + dayOfWeek - resultDate.getDay()) % 7);
  resultDate.setHours(hours, 0, 0, 0);
  return resultDate;
}
