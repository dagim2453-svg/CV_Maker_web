export function PersonalForm({ personal, onchange }) {
  return (
    <>
      <fieldset className="personal-info-fieldset">
        <legend>Personal Info</legend>
        <form action="" className="personal-info-form">
          <input
            type="text"
            name="name"
            id=""
            placeholder="name"
            value={personal.name}
            onChange={onchange}
          />
          <input type="email" name="" id="" placeholder="email" />
          <input type="number" name="" id="" placeholder="phone number" />
          <input type="text" name="" id="" placeholder="linkedIn" />
          <input type="text" name="" id="" placeholder="github" />
          <input type="text" name="" id="" placeholder="location" />
        </form>
      </fieldset>
    </>
  );
}
