import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import App from '../App';

describe('Vexel Full Website End-to-End Tests', () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('resets scroll to top (0, 0) whenever switching routes or AI sub-tabs', () => {
    render(<App />);
    const scrollSpy = vi.mocked(window.scrollTo);
    scrollSpy.mockClear();

    // Navigate via Navbar to Services
    fireEvent.click(screen.getByRole('button', { name: /სერვისები/i }));
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });

    scrollSpy.mockClear();
    // Navigate to Oil Tracker
    fireEvent.click(screen.getAllByRole('button', { name: /ზეთის აღრიცხვა/i })[0]);
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });

    scrollSpy.mockClear();
    // Navigate to AI Diagnostics & switch sub-tabs
    fireEvent.click(screen.getAllByRole('button', { name: /AI დიაგნოსტიკა/i })[0]);
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });

    scrollSpy.mockClear();
    fireEvent.click(screen.getByRole('button', { name: /ტექპასპორტის \/ VIN სკანერი/i }));
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  });

  it('Demo Control Panel runs Scenario 1 (Prius P0420), Scenario 2 (Oil Due 6,750/7,000), and Scenario 3 (Reset)', async () => {
    render(<App />);

    // Scenario 1: Prius P0420
    fireEvent.click(screen.getByText(/სცენარი 1: Prius P0420 ჩეკი/i));
    await waitFor(() => {
      expect(screen.getByText(/კატალიზატორის ეფექტურობა ზღვარზე ქვემოთაა/i)).toBeInTheDocument();
    });

    // Scenario 2: Oil Due 6,750 / 7,000 km
    fireEvent.click(screen.getByText(/სცენარი 2: ზეთის ვადა იწურება/i));
    expect(screen.getAllByText(/6,750/).length).toBeGreaterThan(0);
    expect(screen.getByText(/მოახლოებულია შეცვლა!/i)).toBeInTheDocument();

    // Scenario 3: Reset
    fireEvent.click(screen.getByText(/სცენარი 3: მონაცემების გასუფთავება/i));
    expect(
      screen.getByRole('heading', { name: /გაიგე პრობლემა წამებში/i })
    ).toBeInTheDocument();
  });

  it('AI Diagnostics Tab 1 (Photo Upload), Tab 2 (OBD + Georgian Symptoms + Fallback), and Tab 3 (VIN 5W-20 + OCR)', async () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /AI დიაგნოსტიკა/i })[0]);

    // Tab 1: Upload photo with "oil" hint
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    const oilFile = new File(['dummy'], 'dashboard_oil_light.png', { type: 'image/png' });
    fireEvent.change(fileInput, { target: { files: [oilFile] } });

    await waitFor(
      () => {
        expect(screen.getByText(/ზეთის წნევის კრიტიკული ინდიკატორი/i)).toBeInTheDocument();
      },
      { timeout: 2500 }
    );

    // Tab 2: OBD-II + Georgian symptom + Fallback code
    fireEvent.click(screen.getByRole('button', { name: /Check Engine კოდის გაშიფვრა/i }));
    const obdInput = screen.getByPlaceholderText(/P0420 ან ძრავი ძიგძიგებს/i);

    fireEvent.change(obdInput, { target: { value: 'ძრავი ძიგძიგებს' } });
    fireEvent.submit(obdInput.closest('form')!);
    await waitFor(() => {
      expect(screen.getByText(/ძრავის ძიგძიგი \/ არასტაბილური ბრუნები/i)).toBeInTheDocument();
    });

    fireEvent.change(obdInput, { target: { value: 'P0999' } });
    fireEvent.submit(obdInput.closest('form')!);
    await waitFor(() => {
      expect(screen.getByText(/დიაგნოსტიკური კოდი P0999/i)).toBeInTheDocument();
    });

    // Tab 3: VIN Ford Fusion (5W-20 preservation!)
    fireEvent.click(screen.getByRole('button', { name: /ტექპასპორტის \/ VIN სკანერი/i }));
    fireEvent.click(screen.getByText(/Ford Fusion/i));
    await waitFor(
      () => {
        expect(screen.getByText(/5W-20 • 4.3 ლიტრი/i)).toBeInTheDocument();
      },
      { timeout: 2000 }
    );

    fireEvent.click(screen.getByRole('button', { name: /პაკეტის კალათაში დამატება \(205 ₾\)/i }));
    fireEvent.click(screen.getByRole('button', { name: 'კალათის გახსნა' }));
    expect(screen.getByText(/5W-20 სრული სინთეტიკა/i)).toBeInTheDocument();
  });

  it('Services Catalog displays all 6 services, updates price on option change, and adds to cart', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /სერვისები/i }));

    expect(screen.getByText('სერვისი #1')).toBeInTheDocument();
    expect(screen.getByText('სერვისი #6')).toBeInTheDocument();

    // Change oil viscosity select to 5W-40 (+20 ₾ -> 215 ₾)
    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[2], { target: { value: '5W-40' } });
    expect(screen.getByText('215 ₾')).toBeInTheDocument();

    const addButtons = screen.getAllByRole('button', { name: /კალათაში დამატება/i });
    fireEvent.click(addButtons[2]);

    fireEvent.click(screen.getByRole('button', { name: 'კალათის გახსნა' }));
    expect(screen.getAllByText(/215 ₾/).length).toBeGreaterThan(0);
  });

  it('Oil Tracker allows free odometer typing/backspacing, shows overdue status, reminder modal, and 10% reorder', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /ზეთის აღრიცხვა/i })[0]);

    const odoInput = screen.getByLabelText('მიმდინარე გარბენი') as HTMLInputElement;
    // Simulate clearing & typing 150500 without premature clamping
    fireEvent.change(odoInput, { target: { value: '' } });
    expect(odoInput.value).toBe('');
    fireEvent.change(odoInput, { target: { value: '150500' } });
    fireEvent.blur(odoInput);

    expect(screen.getByText(/ვადაგადაცილებულია!/i)).toBeInTheDocument();

    // Reminder Simulation Modal
    fireEvent.click(screen.getByRole('button', { name: /შეხსენების სიმულაცია/i }));
    expect(screen.getByText(/SMS შეტყობინება — Vexel/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /დახურვა/i }));

    // One-click reorder with 10% loyalty discount (195 -> 176 ₾)
    fireEvent.click(screen.getByRole('button', { name: /ერთი კლიკით განმეორებითი შეკვეთა/i }));
    expect(screen.getAllByText('176 ₾').length).toBeGreaterThan(0);
  });

  it('Cart promo codes, checkout validation, BOG 3D Secure payment, Receipt accuracy, Live Order Tracker, and localStorage persistence', async () => {
    render(<App />);

    // Add Oil package from Oil Tracker (10% off -> 176 ₾)
    fireEvent.click(screen.getAllByRole('button', { name: /ზეთის აღრიცხვა/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /ერთი კლიკით განმეორებითი შეკვეთა/i }));

    // Apply FIRST15 promo (15% off 176 -> 26 ₾ discount) and use 15 ₾ bonus
    fireEvent.click(screen.getByRole('button', { name: 'FIRST15' }));
    const bonusCheckbox = screen.getByRole('checkbox');
    fireEvent.click(bonusCheckbox);

    // 176 - 26 - 15 = 135 ₾
    expect(screen.getByText('135 ₾')).toBeInTheDocument();

    // Open Checkout
    fireEvent.click(screen.getByRole('button', { name: /შეკვეთის გაფორმება/i }));

    // Test invalid phone validation
    const phoneInput = screen.getByDisplayValue('+995 599 42 18 90');
    fireEvent.change(phoneInput, { target: { value: '12345' } });
    fireEvent.click(screen.getByRole('button', { name: /გადახდაზე გადასვლა/i }));
    expect(screen.getByText(/ვალიდური ქართული ნომერი/i)).toBeInTheDocument();

    // Fix phone & proceed to BOG Pay
    fireEvent.change(phoneInput, { target: { value: '+995 599 42 18 90' } });
    fireEvent.click(screen.getByRole('button', { name: /გადახდაზე გადასვლა/i }));

    // BOG Pay modal -> Auto-fill -> 3D Secure -> 4321 -> Confirm
    fireEvent.click(screen.getByRole('button', { name: /ბარათის ავტო-შევსება/i }));
    fireEvent.click(screen.getByRole('button', { name: /გაგრძელება \(3D Secure\)/i }));
    const smsInput = screen.getByPlaceholderText('1234');
    fireEvent.change(smsInput, { target: { value: '4321' } });
    fireEvent.click(screen.getByRole('button', { name: /გადახდის დადასტურება/i }));

    await waitFor(
      () => {
        expect(screen.getByText(/ლაივ შეკვეთის ტრეკერი/i)).toBeInTheDocument();
        expect(screen.getByText(/SMS დადასტურების პრევიუ/i)).toBeInTheDocument();
      },
      { timeout: 2000 }
    );

    // Verify receipt shows discounted line-item price (176 ₾, not 195 ₾) and 135 ₾ paid
    expect(screen.getByText('176 ₾')).toBeInTheDocument();
    expect(screen.getAllByText('135 ₾').length).toBeGreaterThan(0);

    // Advance order status & trigger operational scenarios
    fireEvent.click(screen.getByRole('button', { name: /შემდეგ ეტაპზე გადასვლა/i }));
    fireEvent.click(screen.getByRole('button', { name: /სიმულაცია: ამინდის გამო დაგვიანება/i }));
    expect(screen.getByText(/ამინდის გამო დაგვიანება \(\+15 ₾ Vexel ბონუსი\)/i)).toBeInTheDocument();

    // Sync oil package to Oil Tracker
    fireEvent.click(screen.getByRole('button', { name: /ზეთის აღრიცხვის განახლება/i }));
    expect(screen.getByText(/უკვე განახლდა ციფრულ წიგნაკში/i)).toBeInTheDocument();

    // Verify localStorage persistence
    const savedOrders = JSON.parse(localStorage.getItem('vexel_orders_v1') || '[]');
    expect(savedOrders.length).toBe(2);
  });

  it('supports TBC 0% installment, Apple/Google Pay, and B2B Invoice payment flows', async () => {
    render(<App />);

    // 1. B2B Invoice
    fireEvent.click(screen.getByRole('button', { name: /სერვისები/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /კალათაში დამატება/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: 'კალათის გახსნა' }));
    fireEvent.click(screen.getByRole('button', { name: /შეკვეთის გაფორმება/i }));

    fireEvent.click(screen.getByText('B2B ინვოისი'));
    fireEvent.click(screen.getByRole('button', { name: /გადახდაზე გადასვლა/i }));
    expect(screen.getByText(/B2B კორპორატიული ინვოისი/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ინვოისის გენერაცია/i }));

    await waitFor(
      () => {
        expect(screen.getAllByText(/B2B ინვოისი \(უნაღდო ანგარიშსწორება\)/i).length).toBeGreaterThan(0);
      },
      { timeout: 2000 }
    );

    // 2. TBC 0% Installment
    fireEvent.click(screen.getByRole('button', { name: /სერვისები/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /კალათაში დამატება/i })[1]);
    fireEvent.click(screen.getByRole('button', { name: 'კალათის გახსნა' }));
    fireEvent.click(screen.getByRole('button', { name: /შეკვეთის გაფორმება/i }));

    fireEvent.click(screen.getByText('თიბისი ბანკი'));
    fireEvent.click(screen.getByRole('button', { name: /გადახდაზე გადასვლა/i }));
    fireEvent.click(screen.getByRole('button', { name: /TBC 0% განვადება/i }));
    fireEvent.click(screen.getByRole('button', { name: /განვადების დადასტურება/i }));

    await waitFor(
      () => {
        expect(screen.getAllByText(/თიბისი 0% განვადება \(6 თვე\)/i).length).toBeGreaterThan(0);
      },
      { timeout: 2000 }
    );

    // 3. Apple / Google Pay
    fireEvent.click(screen.getByRole('button', { name: /სერვისები/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /კალათაში დამატება/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: 'კალათის გახსნა' }));
    fireEvent.click(screen.getByRole('button', { name: /შეკვეთის გაფორმება/i }));

    fireEvent.click(screen.getByText('Apple / Google Pay'));
    fireEvent.click(screen.getByRole('button', { name: /გადახდაზე გადასვლა/i }));
    fireEvent.click(screen.getByRole('button', { name: /დადასტურება Face ID \/ Touch ID-ით/i }));

    await waitFor(
      () => {
        expect(screen.getAllByText(/Apple Pay \/ Google Pay/i).length).toBeGreaterThan(0);
      },
      { timeout: 2000 }
    );
  });
});
