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
          <input
            type="email"
            name="email"
            value={personal.email}
            onChange={onchange}
            id=""
            placeholder="email"
          />
          <input
            type="number"
            name="phone"
            value={personal.phone}
            onChange={onchange}
            id=""
            placeholder="phone number"
          />
          <input
            type="text"
            name="linkedIn"
            value={personal.linkedIn}
            onChange={onchange}
            id=""
            placeholder="linkedIn"
          />
          <input
            type="text"
            name="github"
            value={personal.github}
            onChange={onchange}
            id=""
            placeholder="github"
          />
          <input
            type="text"
            name="location"
            value={personal.location}
            onChange={onchange}
            id=""
            placeholder="location"
          />
        </form>
      </fieldset>
    </>
  );
}
